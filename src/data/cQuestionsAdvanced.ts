import { CQuestionRecord } from '../types';

export const C_QUESTIONS_ADVANCED: CQuestionRecord[] = [
  // =========================================================
  // TOPIC 07: NESTED LOOPS (16 questions)
  // =========================================================
  {
    id: '07_nested_loops_01',
    number: 67,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q1',
    title: 'Increasing Star Pattern (* to *****)',
    originalStatement: 'Print an increasing star pattern: *, **, ***, ****, *****.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use an outer loop for 5 rows (i = 1..5) and an inner loop printing i stars on row i.',
    inputFormat: 'No input required.',
    outputFormat: '5 lines with 1, 2, 3, 4, and 5 asterisks.',
    algorithm: [
      'Start.',
      'Outer loop: for i = 1 to 5.',
      'Inner loop: for j = 1 to i, print "*".',
      'After inner loop finishes, print a newline "\\n".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 1..5', detail: 'Controls row number', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..i', detail: 'Print "*" for each column', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'Move to next row', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '*\n**\n***\n****\n*****',
    dryRun: [
      'i=1: j runs 1..1 -> *',
      'i=2: j runs 1..2 -> **',
      'i=3: ***; i=4: ****; i=5: *****',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Each row i requires i stars, so the inner loop bound depends directly on the outer loop counter i.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '5-row increasing star pattern',
        stdin: '\n',
        expectedStdout: '*\n**\n***\n****\n*****',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_02',
    number: 68,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q2',
    title: 'Decreasing Star Pattern (***** to *)',
    originalStatement: 'Print a decreasing star pattern: *****, ****, ***, **, *.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use an outer loop counting down i = 5 down to 1 and an inner loop printing i stars per row.',
    inputFormat: 'No input required.',
    outputFormat: '5 lines with 5, 4, 3, 2, and 1 asterisks.',
    algorithm: [
      'Start.',
      'Outer loop: for i = 5 down to 1.',
      'Inner loop: for j = 1 to i, print "*".',
      'Print newline "\\n" after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 5 down to 1', detail: 'Row star count shrinks each row', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..i', detail: 'Print "*" i times', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'Move to next line', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '*****\n****\n***\n**\n*',
    dryRun: [
      'i=5: *****; i=4: ****; i=3: ***; i=2: **; i=1: *.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 5; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Decrementing the outer counter i from 5 down to 1 naturally prints fewer stars on each successive line.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '5-row decreasing star pattern',
        stdin: '\n',
        expectedStdout: '*****\n****\n***\n**\n*',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_03',
    number: 69,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q3',
    title: 'Number Triangle Pattern (1, 12, ..., 12345)',
    originalStatement: 'Print the number pattern 1; 12; 123; 1234; 12345.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Print 5 rows where row i displays digits 1 through i without spaces.',
    inputFormat: 'No input required.',
    outputFormat: '5 lines: 1, 12, 123, 1234, 12345.',
    algorithm: [
      'Start.',
      'Outer loop i from 1 to 5.',
      'Inner loop j from 1 to i: print j.',
      'Print newline after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 1..5', detail: 'Select row i', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..i', detail: 'Print column number j', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'End row', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '1\n12\n123\n1234\n12345',
    dryRun: [
      'i=1: prints 1; i=2: prints 12; i=3: 123; i=4: 1234; i=5: 12345.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d", j);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Printing the inner counter j produces increasing columns 1..i on every row.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '1 to 12345 triangle',
        stdin: '\n',
        expectedStdout: '1\n12\n123\n1234\n12345',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_04',
    number: 70,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q4',
    title: 'Repeated Row Number Pattern (1, 22, ..., 55555)',
    originalStatement: 'Print the pattern 1; 22; 333; 4444; 55555.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Print 5 rows where row i prints the outer loop number i exactly i times.',
    inputFormat: 'No input required.',
    outputFormat: '5 lines: 1, 22, 333, 4444, 55555.',
    algorithm: [
      'Start.',
      'Outer loop i from 1 to 5.',
      'Inner loop j from 1 to i: print outer loop value i.',
      'Print newline after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 1..5', detail: 'Select row digit i', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..i', detail: 'Print i repeatedly', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'End row', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '1\n22\n333\n4444\n55555',
    dryRun: [
      'i=1 -> 1; i=2 -> 22; i=3 -> 333; i=4 -> 4444; i=5 -> 55555.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d", i);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Printing i instead of j repeats the current row number i times.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '1 to 55555 pattern',
        stdin: '\n',
        expectedStdout: '1\n22\n333\n4444\n55555',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_05',
    number: 71,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q5',
    title: 'Print 12345 on Five Lines',
    originalStatement: 'Print 12345 on five separate lines.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use a 5-row outer loop and a 1..5 inner loop to print the sequence 12345 on 5 separate lines.',
    inputFormat: 'No input required.',
    outputFormat: '5 identical lines each containing 12345.',
    algorithm: [
      'Start.',
      'Outer loop i from 1 to 5.',
      'Inner loop j from 1 to 5: print j.',
      'Print newline after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 1..5', detail: '5 rows', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..5', detail: 'Print 1..5 on row', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'Move to next line', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '12345\n12345\n12345\n12345\n12345',
    dryRun: [
      'For each of i = 1, 2, 3, 4, 5, inner loop prints 12345 followed by newline.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= 5; j++) {
            printf("%d", j);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Both outer and inner loops run from 1 to 5, creating a fixed 5×5 numeric block.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '5 lines of 12345',
        stdin: '\n',
        expectedStdout: '12345\n12345\n12345\n12345\n12345',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_06',
    number: 72,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q6',
    title: 'Square of Stars of Size N',
    originalStatement: 'Print a square of stars of size N.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read integer N and print an N × N square grid of asterisks.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'N rows each containing N asterisks.',
    algorithm: [
      'Start and read integer n.',
      'Outer loop i from 1 to n.',
      'Inner loop j from 1 to n: print "*".',
      'Print newline after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read square size N', shape: 'process' },
      { id: 'n3', label: 'Outer for i = 1..n', detail: 'Iterate N rows', shape: 'decision' },
      { id: 'n4', label: 'Inner for j = 1..n', detail: 'Print N stars & newline', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '4',
    sampleOutput: '****\n****\n****\n****',
    dryRun: [
      'n = 4.',
      'Outer loop runs 4 times; each time inner loop prints **** and newline.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter square size: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Both loops run N times, producing an N-by-N grid of stars.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '4x4 star square',
        stdin: '4\n',
        expectedStdout: '****\n****\n****\n****',
        matchType: 'pattern_lines',
      },
      {
        label: '3x3 star square',
        stdin: '3\n',
        expectedStdout: '***\n***\n***',
        isHidden: true,
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_07',
    number: 73,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q7',
    title: 'Right-Angled Triangle of Numbers (N Rows)',
    originalStatement: 'Print a right-angled triangle of numbers.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read the number of rows N and print a right-angled triangle of space-separated numbers (1 on row 1, 1 2 on row 2, ..., 1..N on row N).',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'N rows forming a right-angled triangle of numbers.',
    algorithm: [
      'Start and read number of rows n.',
      'Outer loop i from 1 to n.',
      'Inner loop j from 1 to i: print j (with spaces between columns).',
      'Print newline after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read row count N', shape: 'process' },
      { id: 'n3', label: 'Outer for i = 1..n', detail: 'Row loop', shape: 'decision' },
      { id: 'n4', label: 'Inner for j = 1..i', detail: 'Print 1..i', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '4',
    sampleOutput: '1\n1 2\n1 2 3\n1 2 3 4',
    dryRun: [
      'n = 4.',
      'i=1 -> 1; i=2 -> 1 2; i=3 -> 1 2 3; i=4 -> 1 2 3 4.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter number of rows: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", j);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Parameterized by N so students can generate any triangle height cleanly.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '4-row triangle',
        stdin: '4\n',
        expectedStdout: '1\n1 2\n1 2 3\n1 2 3 4',
        matchType: 'pattern_lines',
      },
      {
        label: '5-row triangle',
        stdin: '5\n',
        expectedStdout: '1\n1 2\n1 2 3\n1 2 3 4\n1 2 3 4 5',
        isHidden: true,
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_08',
    number: 74,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q8',
    title: 'Inverted Right-Angled Triangle of Stars (N Rows)',
    originalStatement: 'Print an inverted right-angled triangle.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read row count N and print an inverted right-angled star triangle with N stars in row 1 down to 1 star in row N.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'N rows with N, N-1, ..., 1 stars.',
    algorithm: [
      'Start and read integer n.',
      'Outer loop i from n down to 1.',
      'Inner loop j from 1 to i: print "*".',
      'Print newline after each row.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read row count N', shape: 'process' },
      { id: 'n3', label: 'Outer for i = n down to 1', detail: 'Decrease row width', shape: 'decision' },
      { id: 'n4', label: 'Inner for j = 1..i', detail: 'Print i stars & newline', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '4',
    sampleOutput: '****\n***\n**\n*',
    dryRun: [
      'n = 4.',
      'i=4 -> ****; i=3 -> ***; i=2 -> **; i=1 -> *.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter number of rows: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = n; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Counting down from N to 1 invert the right-angled star triangle cleanly.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '4-row inverted triangle',
        stdin: '4\n',
        expectedStdout: '****\n***\n**\n*',
        matchType: 'pattern_lines',
      },
      {
        label: '5-row inverted triangle',
        stdin: '5\n',
        expectedStdout: '*****\n****\n***\n**\n*',
        isHidden: true,
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_09',
    number: 75,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q9',
    title: 'Centered Star Pyramid (1, 3, 5, 7, 9 Stars)',
    originalStatement:
      'Print the centered star pattern with rows containing 1, 3, 5, 7 and 9 stars.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Print 5 rows forming a centered pyramid. Row i (1..5) prints (5 - i) leading spaces followed by (2*i - 1) stars.',
    inputFormat: 'No input required.',
    outputFormat: '5 centered rows with 1, 3, 5, 7, and 9 stars.',
    algorithm: [
      'Start and set rows = 5.',
      'Outer loop i from 1 to 5.',
      'First inner loop s from 1 to (5 - i): print a space " ".',
      'Second inner loop k from 1 to (2 * i - 1): print "*".',
      'Print newline after each row and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'rows = 5', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 1..5', detail: 'Row loop', shape: 'decision' },
      { id: 'n3', label: 'Print (5 - i) spaces', detail: 'Center-align the row', shape: 'process' },
      { id: 'n4', label: 'Print (2*i - 1) stars & \\n', detail: '1, 3, 5, 7, 9 stars', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '    *\n   ***\n  *****\n *******\n*********',
    dryRun: [
      'i=1: 4 spaces + 1 star',
      'i=2: 3 spaces + 3 stars',
      'i=3: 2 spaces + 5 stars',
      'i=4: 1 space  + 7 stars',
      'i=5: 0 spaces + 9 stars',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int rows = 5;
    for (int i = 1; i <= rows; i++) {
        for (int s = 1; s <= rows - i; s++) {
            printf(" ");
        }
        for (int k = 1; k <= 2 * i - 1; k++) {
            printf("*");
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Each row uses two sequential inner loops inside the row loop: one for leading spaces (rows - i) and one for odd star counts (2*i - 1).',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '5-row centered star pyramid',
        stdin: '\n',
        expectedStdout: '    *\n   ***\n  *****\n *******\n*********',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_10',
    number: 76,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q10',
    title: 'Multiplication Tables from 1 to 10',
    originalStatement:
      'Print the multiplication tables from 1 to 10 using nested loops.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use an outer loop i = 1..10 and an inner loop j = 1..10 to print the multiplication grid or tables from 1 to 10.',
    inputFormat: 'No input required.',
    outputFormat: '10 rows showing multiplication tables 1..10 (10 products per row).',
    algorithm: [
      'Start.',
      'Outer loop i from 1 to 10.',
      'Inner loop j from 1 to 10: print i * j.',
      'Print newline after each row and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 1..10', detail: 'Select table row i', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..10', detail: 'Print i * j formatted', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'Advance to next table', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput:
      '  1   2   3   4   5   6   7   8   9  10\n  2   4   6   8  10  12  14  16  18  20\n  3   6   9  12  15  18  21  24  27  30\n  4   8  12  16  20  24  28  32  36  40\n  5  10  15  20  25  30  35  40  45  50\n  6  12  18  24  30  36  42  48  54  60\n  7  14  21  28  35  42  49  56  63  70\n  8  16  24  32  40  48  56  64  72  80\n  9  18  27  36  45  54  63  72  81  90\n 10  20  30  40  50  60  70  80  90 100',
    dryRun: [
      'i=1 prints 1 2 3 ... 10.',
      'i=2 prints 2 4 6 ... 20.',
      '...',
      'i=10 prints 10 20 30 ... 100.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        for (int j = 1; j <= 10; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%3d", i * j);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Using %3d aligns columns neatly across all 10 multiplication tables.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: 'All 100 entries of 1..10 table',
        stdin: '\n',
        expectedStdout:
          '  1   2   3   4   5   6   7   8   9  10\n  2   4   6   8  10  12  14  16  18  20\n  3   6   9  12  15  18  21  24  27  30\n  4   8  12  16  20  24  28  32  36  40\n  5  10  15  20  25  30  35  40  45  50\n  6  12  18  24  30  36  42  48  54  60\n  7  14  21  28  35  42  49  56  63  70\n  8  16  24  32  40  48  56  64  72  80\n  9  18  27  36  45  54  63  72  81  90\n 10  20  30  40  50  60  70  80  90 100',
        matchType: 'number_sequence',
        expectedNumbers: Array.from({ length: 100 }, (_, idx) => {
          const r = Math.floor(idx / 10) + 1;
          const c = (idx % 10) + 1;
          return r * c;
        }),
      },
    ],
  },
  {
    id: '07_nested_loops_11',
    number: 77,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q11',
    title: 'All Prime Numbers from 1 to N (Nested Loops)',
    originalStatement: 'Print all prime numbers from 1 to N using nested loops.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Read N. Use an outer loop from 2 to N and an inner divisor loop to print every prime integer up to N.',
    inputFormat: 'A single integer N.',
    outputFormat: 'Space-separated list of prime numbers <= N.',
    algorithm: [
      'Start and read integer n.',
      'Outer loop num from 2 to n.',
      'Set isPrime = 1; inner loop d from 2 while d * d <= num.',
      'If num % d == 0, set isPrime = 0 and break.',
      'If isPrime == 1, print num.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read limit N', shape: 'process' },
      { id: 'n3', label: 'Outer for num = 2..n', detail: 'Test each integer', shape: 'decision' },
      { id: 'n4', label: 'Inner for d*d <= num', detail: 'Check divisors', shape: 'decision' },
      { id: 'n5', label: 'Print prime & End', detail: 'Output primes <= N', shape: 'end' },
    ],
    sampleInput: '15',
    sampleOutput: '2 3 5 7 11 13',
    dryRun: [
      'n = 15.',
      'Primes <= 15 found by nested divisor check: 2, 3, 5, 7, 11, 13.',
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
      'Nested loops test divisibility for each candidate from 2 to N without skipping prime 2.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: 'Primes up to 15',
        stdin: '15\n',
        expectedStdout: '2 3 5 7 11 13',
        matchType: 'number_sequence',
        expectedNumbers: [2, 3, 5, 7, 11, 13],
      },
      {
        label: 'Primes up to 25',
        stdin: '25\n',
        expectedStdout: '2 3 5 7 11 13 17 19 23',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [2, 3, 5, 7, 11, 13, 17, 19, 23],
      },
    ],
  },
  {
    id: '07_nested_loops_12',
    number: 78,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q12',
    title: 'Factors of Every Number from 1 to N',
    originalStatement: 'Print all factors of every number from 1 to N.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read N. For each integer i from 1 to N, print i followed by all integers j (1..i) that divide i evenly.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'One line per number i: "<i>: <factors>".',
    algorithm: [
      'Start and read integer n.',
      'Outer loop i from 1 to n: print "i:".',
      'Inner loop j from 1 to i: if i % j == 0, print j.',
      'Print newline after each i and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read limit N', shape: 'process' },
      { id: 'n3', label: 'Outer for i = 1..n', detail: 'Select integer i', shape: 'decision' },
      { id: 'n4', label: 'Inner for j = 1..i', detail: 'If i % j == 0 print j', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '6',
    sampleOutput: '1: 1\n2: 1 2\n3: 1 3\n4: 1 2 4\n5: 1 5\n6: 1 2 3 6',
    dryRun: [
      '1 -> 1; 2 -> 1 2; 3 -> 1 3; 4 -> 1 2 4; 5 -> 1 5; 6 -> 1 2 3 6.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter upper limit: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        printf("%d:", i);
        for (int j = 1; j <= i; j++) {
            if (i % j == 0) {
                printf(" %d", j);
            }
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'For each i from 1 to N, the inner loop checks every divisor j from 1 up to i.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: 'Factors for 1..6',
        stdin: '6\n',
        expectedStdout: '1: 1\n2: 1 2\n3: 1 3\n4: 1 2 4\n5: 1 5\n6: 1 2 3 6',
        matchType: 'pattern_lines',
      },
      {
        label: 'Factors for 1..4',
        stdin: '4\n',
        expectedStdout: '1: 1\n2: 1 2\n3: 1 3\n4: 1 2 4',
        isHidden: true,
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_13',
    number: 79,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q13',
    title: 'Inverted Number Pattern (1 2 3 4 5 down to 1)',
    originalStatement:
      'Print the pattern: 1 2 3 4 5; 1 2 3 4; 1 2 3; 1 2; 1.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Print 5 rows starting from 1 2 3 4 5 down to 1 using nested loops.',
    inputFormat: 'No input required.',
    outputFormat: '5 rows with space-separated sequences 1..5 down to 1.',
    algorithm: [
      'Start.',
      'Outer loop i from 5 down to 1.',
      'Inner loop j from 1 to i: print j.',
      'Print newline after each row and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Outer for i = 5 down to 1', detail: 'Shrink row end bound', shape: 'decision' },
      { id: 'n3', label: 'Inner for j = 1..i', detail: 'Print j with spaces', shape: 'process' },
      { id: 'n4', label: 'Print newline', detail: 'Advance row', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '(No input required)',
    sampleOutput: '1 2 3 4 5\n1 2 3 4\n1 2 3\n1 2\n1',
    dryRun: [
      'i=5 -> 1 2 3 4 5; i=4 -> 1 2 3 4; i=3 -> 1 2 3; i=2 -> 1 2; i=1 -> 1.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    for (int i = 5; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            if (j > 1) {
                printf(" ");
            }
            printf("%d", j);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Counting the outer loop down from 5 to 1 limits each row to 1..i.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: 'Inverted number pattern',
        stdin: '\n',
        expectedStdout: '1 2 3 4 5\n1 2 3 4\n1 2 3\n1 2\n1',
        matchType: 'pattern_lines',
      },
    ],
  },
  {
    id: '07_nested_loops_14',
    number: 80,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q14',
    title: "Pascal's Triangle (Nested Loops)",
    originalStatement: "Print Pascal's Triangle using nested loops.",
    difficulty: 'Hard',
    status: 'ready',
    problemExplanation:
      'Read the number of rows N and print the first N rows of Pascal’s Triangle where each entry is computed sequentially using val = val * (i - j) / (j + 1).',
    inputFormat: 'A single positive integer N.',
    outputFormat: "N centered rows of Pascal's Triangle.",
    algorithm: [
      'Start and read integer rows.',
      'Outer loop i from 0 to rows - 1.',
      'Print leading spaces (rows - 1 - i) for alignment.',
      'Initialize val = 1; inner loop j from 0 to i: print val, then update val = val * (i - j) / (j + 1).',
      'Print newline after each row and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input rows', detail: 'Read row count', shape: 'process' },
      { id: 'n3', label: 'Outer for i = 0..rows-1', detail: 'val = 1; print spaces', shape: 'decision' },
      { id: 'n4', label: 'Inner for j = 0..i', detail: 'Print val; val = val*(i-j)/(j+1)', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '5',
    sampleOutput: '    1\n   1 1\n  1 2 1\n 1 3 3 1\n1 4 6 4 1',
    dryRun: [
      'i=0: 1; i=1: 1 1; i=2: 1 2 1; i=3: 1 3 3 1; i=4: 1 4 6 4 1.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int rows;
    printf("Enter number of rows: ");
    if (scanf("%d", &rows) != 1) {
        return 0;
    }
    for (int i = 0; i < rows; i++) {
        for (int s = 0; s < rows - 1 - i; s++) {
            printf(" ");
        }
        long long val = 1;
        for (int j = 0; j <= i; j++) {
            if (j > 0) {
                printf(" ");
            }
            printf("%lld", val);
            val = val * (i - j) / (j + 1);
        }
        printf("\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Computing C(i, j+1) directly from C(i, j) avoids computing factorials inside the inner loop and prevents overflow.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: '5-row Pascal triangle',
        stdin: '5\n',
        expectedStdout: '    1\n   1 1\n  1 2 1\n 1 3 3 1\n1 4 6 4 1',
        matchType: 'number_sequence',
        expectedNumbers: [1, 1, 1, 1, 2, 1, 1, 3, 3, 1, 1, 4, 6, 4, 1],
      },
      {
        label: '4-row Pascal triangle',
        stdin: '4\n',
        expectedStdout: '   1\n  1 1\n 1 2 1\n1 3 3 1',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [1, 1, 1, 1, 2, 1, 1, 3, 3, 1],
      },
    ],
  },
  {
    id: '07_nested_loops_15',
    number: 81,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q15',
    title: 'All Armstrong Numbers Between 1 and N',
    originalStatement:
      'Find all Armstrong numbers between 1 and N using nested loops.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Read N. Loop num from 1 to N, count its digits, sum digit^digits using nested loops, and print num whenever sum == num.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'Space-separated Armstrong numbers in [1, N].',
    algorithm: [
      'Start and read integer n.',
      'Outer loop num from 1 to n.',
      'Count digits k of num; then extract each digit and compute digit^k via inner loop, summing into total.',
      'If total == num, print num.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read upper limit N', shape: 'process' },
      { id: 'n3', label: 'Outer for num = 1..n', detail: 'Count digits & sum powers', shape: 'decision' },
      { id: 'n4', label: 'Is sum == num?', detail: 'Print num if Armstrong', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '500',
    sampleOutput: '1 2 3 4 5 6 7 8 9 153 370 371 407',
    dryRun: [
      '1..9 are 1-digit Armstrong numbers.',
      '153 = 1^3+5^3+3^3, 370 = 3^3+7^3+0^3, 371 = 3^3+7^3+1^3, 407 = 4^3+0^3+7^3.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n, first = 1;
    printf("Enter upper limit: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    for (int num = 1; num <= n; num++) {
        int digits = 0, temp = num;
        while (temp > 0) {
            digits++;
            temp /= 10;
        }
        int sum = 0;
        temp = num;
        while (temp > 0) {
            int d = temp % 10;
            int p = 1;
            for (int k = 0; k < digits; k++) {
                p *= d;
            }
            sum += p;
            temp /= 10;
        }
        if (sum == num) {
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
      'Works for any number of digits (1-digit, 3-digit, 4-digit such as 1634) using exact integer powers.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: 'Armstrong numbers up to 500',
        stdin: '500\n',
        expectedStdout: '1 2 3 4 5 6 7 8 9 153 370 371 407',
        matchType: 'number_sequence',
        expectedNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407],
      },
      {
        label: 'Armstrong numbers up to 2000',
        stdin: '2000\n',
        expectedStdout: '1 2 3 4 5 6 7 8 9 153 370 371 407 1634',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634],
      },
    ],
  },
  {
    id: '07_nested_loops_16',
    number: 82,
    topicId: '07_nested_loops',
    topicName: 'Nested Loops',
    sourceRef: 'Topic 07 · Q16',
    title: 'Prime Numbers Between Two Given Numbers',
    originalStatement:
      'Print all prime numbers between two given numbers using nested loops.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Read two integers low and high (swapping if low > high) and print every prime integer in the inclusive range [low, high] using nested loops.',
    inputFormat: 'Two integers low and high.',
    outputFormat: 'Space-separated primes between low and high (inclusive), or "No primes in range".',
    algorithm: [
      'Start and read integers low and high.',
      'If low > high, swap them; clamp low < 2 up to 2.',
      'Outer loop num from low to high.',
      'Inner loop d from 2 while d * d <= num to test primality.',
      'Print each prime found (or "No primes in range" if none).',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input low, high', detail: 'Order range [low, high]', shape: 'process' },
      { id: 'n3', label: 'Outer for num = low..high', detail: 'Candidate loop', shape: 'decision' },
      { id: 'n4', label: 'Inner for d*d <= num', detail: 'Check divisors', shape: 'decision' },
      { id: 'n5', label: 'Print Primes & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '10 30',
    sampleOutput: '11 13 17 19 23 29',
    dryRun: [
      'Range [10, 30].',
      'Candidates passing inner divisor loop: 11, 13, 17, 19, 23, 29.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int low, high, first = 1;
    printf("Enter lower bound: ");
    if (scanf("%d", &low) != 1) {
        return 0;
    }
    printf("Enter upper bound: ");
    if (scanf("%d", &high) != 1) {
        return 0;
    }
    if (low > high) {
        int tmp = low;
        low = high;
        high = tmp;
    }
    if (low < 2) {
        low = 2;
    }
    for (int num = low; num <= high; num++) {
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
    if (first) {
        printf("No primes in range");
    }
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Normalizing reversed bounds and skipping numbers below 2 guarantees valid behavior for any two input integers.',
    requiredConstruct: 'nested_loops',
    judgeCases: [
      {
        label: 'Primes between 10 and 30',
        stdin: '10 30\n',
        expectedStdout: '11 13 17 19 23 29',
        matchType: 'number_sequence',
        expectedNumbers: [11, 13, 17, 19, 23, 29],
      },
      {
        label: 'Primes between 1 and 10',
        stdin: '1 10\n',
        expectedStdout: '2 3 5 7',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [2, 3, 5, 7],
      },
    ],
  },

  // =========================================================
  // TOPIC 08: FUNCTIONS (8 questions)
  // =========================================================
  {
    id: '08_functions_01',
    number: 83,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q1',
    title: 'Square Root and Power Using Library Functions',
    originalStatement:
      'Find the square root and power of a given number using appropriate library functions.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use standard C math library functions sqrt() and pow() from <math.h> to compute the square root of a non-negative number x and x raised to exponent p.',
    inputFormat: 'Two numbers: x (non-negative base) and p (exponent).',
    outputFormat: 'Print "Square Root = <val>" and "Power = <val>" formatted to 2 decimals.',
    algorithm: [
      'Include <stdio.h> and <math.h>.',
      'Read double x and double p.',
      'Compute sqrt(x) (if x >= 0) and pow(x, p).',
      'Display both results formatted to 2 decimal places.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Include <math.h>', shape: 'start' },
      { id: 'n2', label: 'Input x, p', detail: 'Read base and exponent', shape: 'process' },
      { id: 'n3', label: 'Call sqrt(x) & pow(x, p)', detail: 'Use standard library functions', shape: 'process' },
      { id: 'n4', label: 'Print Results & End', detail: 'Display square root and power', shape: 'end' },
    ],
    sampleInput: '16 3',
    sampleOutput: 'Square Root = 4.00\nPower = 4096.00',
    dryRun: [
      'Inputs read: x = 16, p = 3.',
      'sqrt(16) = 4.00; pow(16, 3) = 4096.00.',
    ],
    c17Solution: `#include <stdio.h>
#include <math.h>

int main() {
    double x, p;
    printf("Enter base number: ");
    if (scanf("%lf", &x) != 1) {
        return 0;
    }
    printf("Enter exponent: ");
    if (scanf("%lf", &p) != 1) {
        return 0;
    }
    if (x < 0) {
        printf("Square Root = Undefined for negative numbers\\n");
    } else {
        printf("Square Root = %.2f\\n", sqrt(x));
    }
    printf("Power = %.2f\\n", pow(x, p));
    return 0;
}`,
    solutionExplanation:
      'Demonstrates calling standard library math functions from <math.h> (linked with -lm in C17).',
    judgeCases: [
      {
        label: 'x=16, p=3',
        stdin: '16 3\n',
        expectedStdout: 'Square Root = 4.00\nPower = 4096.00',
        matchType: 'number_sequence',
        expectedNumbers: [4, 4096],
      },
      {
        label: 'x=25, p=2',
        stdin: '25 2\n',
        expectedStdout: 'Square Root = 5.00\nPower = 625.00',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [5, 625],
      },
    ],
  },
  {
    id: '08_functions_02',
    number: 84,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q2',
    title: 'Menu-Driven Calculator Using Separate Functions',
    originalStatement:
      'Create a menu-driven calculator for addition, subtraction, multiplication and division using separate user-defined functions.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Define four separate user-defined functions: add(), subtract(), multiply(), and divide(), and invoke them from a menu-driven main() until Exit (option 5) is selected.',
    inputFormat: 'Menu choice (1..5); options 1..4 are followed by two numbers a and b.',
    outputFormat: 'Calculated result formatted to 2 decimal places, or exit/error message.',
    algorithm: [
      'Define separate functions add(a, b), subtract(a, b), multiply(a, b), divide(a, b).',
      'In main(), repeatedly read choice until choice == 5.',
      'For choices 1..4, read a and b and call the matching user-defined function.',
      'Guard division by zero before calling divide(a, b).',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Declare 4 math functions', shape: 'start' },
      { id: 'n2', label: 'Read choice & switch', detail: '1:Add 2:Sub 3:Mul 4:Div 5:Exit', shape: 'process' },
      { id: 'n3', label: 'Call User Function', detail: 'add / subtract / multiply / divide', shape: 'decision' },
      { id: 'n4', label: 'Repeat until choice == 5', detail: 'Exit when 5 chosen', shape: 'end' },
    ],
    sampleInput: '1 8 4 4 15 3 5',
    sampleOutput: 'Result = 12.00\nResult = 5.00\nExiting calculator',
    dryRun: [
      'Choice 1 -> add(8, 4) = 12.00.',
      'Choice 4 -> divide(15, 3) = 5.00.',
      'Choice 5 -> Exiting calculator.',
    ],
    c17Solution: `#include <stdio.h>

double add(double a, double b) {
    return a + b;
}

double subtract(double a, double b) {
    return a - b;
}

double multiply(double a, double b) {
    return a * b;
}

double divide(double a, double b) {
    return a / b;
}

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
                        printf("Result = %.2f\\n", add(a, b));
                    }
                }
                break;
            case 2:
                printf("Enter first number: ");
                if (scanf("%lf", &a) == 1) {
                    printf("Enter second number: ");
                    if (scanf("%lf", &b) == 1) {
                        printf("Result = %.2f\\n", subtract(a, b));
                    }
                }
                break;
            case 3:
                printf("Enter first number: ");
                if (scanf("%lf", &a) == 1) {
                    printf("Enter second number: ");
                    if (scanf("%lf", &b) == 1) {
                        printf("Result = %.2f\\n", multiply(a, b));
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
                            printf("Result = %.2f\\n", divide(a, b));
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
      'Separating each arithmetic operation into its own function makes main() focused strictly on menu flow and input validation.',
    requiredConstruct: 'function',
    judgeCases: [
      {
        label: 'Add and Divide',
        stdin: '1 8 4 4 15 3 5\n',
        expectedStdout: 'Result = 12.00\nResult = 5.00\nExiting calculator',
        matchType: 'number_sequence',
        expectedNumbers: [12, 5],
      },
      {
        label: 'Subtract and Multiply',
        stdin: '2 10 3 3 6 7 5\n',
        expectedStdout: 'Result = 7.00\nResult = 42.00\nExiting calculator',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [7, 42],
      },
    ],
  },
  {
    id: '08_functions_03',
    number: 85,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q3',
    title: 'Maximum of Three Numbers (User-Defined Function)',
    originalStatement:
      'Create a user-defined function to find the maximum of three numbers.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Write a function maxOfThree(int a, int b, int c) that returns the largest of the three integer parameters.',
    inputFormat: 'Three integers a, b, and c.',
    outputFormat: 'Print "Maximum = <value>".',
    algorithm: [
      'Define int maxOfThree(int a, int b, int c).',
      'Inside maxOfThree, set max = a; if b > max update max = b; if c > max update max = c; return max.',
      'In main(), read a, b, c, call maxOfThree(a, b, c), and print the returned value.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start main()', detail: 'Read a, b, c', shape: 'start' },
      { id: 'n2', label: 'Call maxOfThree(a, b, c)', detail: 'Pass arguments by value', shape: 'process' },
      { id: 'n3', label: 'Compare inside helper', detail: 'Find largest among a, b, c', shape: 'decision' },
      { id: 'n4', label: 'Return max & Print', detail: 'Display returned maximum', shape: 'end' },
    ],
    sampleInput: '19 42 31',
    sampleOutput: 'Maximum = 42',
    dryRun: [
      'maxOfThree(19, 42, 31): max = 19 -> 42 > 19 so max = 42 -> 31 > 42 false -> returns 42.',
    ],
    c17Solution: `#include <stdio.h>

int maxOfThree(int a, int b, int c) {
    int max = a;
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;
}

int main() {
    int a, b, c;
    printf("Enter first integer: ");
    if (scanf("%d", &a) != 1) {
        return 0;
    }
    printf("Enter second integer: ");
    if (scanf("%d", &b) != 1) {
        return 0;
    }
    printf("Enter third integer: ");
    if (scanf("%d", &c) != 1) {
        return 0;
    }
    printf("Maximum = %d\\n", maxOfThree(a, b, c));
    return 0;
}`,
    solutionExplanation:
      'maxOfThree encapsulates comparison logic and returns an int to main().',
    requiredConstruct: 'function',
    judgeCases: [
      {
        label: 'Three positive values',
        stdin: '19 42 31\n',
        expectedStdout: 'Maximum = 42',
        matchType: 'number_exact',
        expectedNumbers: [42],
      },
      {
        label: 'All negative values',
        stdin: '-20 -5 -12\n',
        expectedStdout: 'Maximum = -5',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-5],
      },
    ],
  },
  {
    id: '08_functions_04',
    number: 86,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q4',
    title: 'Even or Odd Using User-Defined Function',
    originalStatement:
      'Check whether a given number is even or odd using a user-defined function.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Write a function isEven(int n) returning 1 if n is even and 0 if odd, and call it from main().',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Even" or "Odd".',
    algorithm: [
      'Define int isEven(int n) returning (n % 2 == 0).',
      'In main(), read integer n.',
      'Call isEven(n); if true print "Even", otherwise print "Odd".',
    ],
    flowchart: [
      { id: 'n1', label: 'Start main()', detail: 'Read integer n', shape: 'start' },
      { id: 'n2', label: 'Call isEven(n)', detail: 'Return (n % 2 == 0)', shape: 'decision' },
      { id: 'n3', label: 'Print Even / Odd', detail: 'True -> Even | False -> Odd', shape: 'end' },
    ],
    sampleInput: '28',
    sampleOutput: 'Even',
    dryRun: [
      'isEven(28) evaluates 28 % 2 == 0 -> returns 1 -> main prints "Even".',
    ],
    c17Solution: `#include <stdio.h>

int isEven(int n) {
    return n % 2 == 0;
}

int main() {
    int n;
    printf("Enter an integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (isEven(n)) {
        printf("Even\\n");
    } else {
        printf("Odd\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'A predicate function returning 1 or 0 keeps main() expressive: if (isEven(n)).',
    requiredConstruct: 'function',
    judgeCases: [
      {
        label: 'Even 28',
        stdin: '28\n',
        expectedStdout: 'Even',
        matchType: 'text_keywords',
        requiredKeywords: ['even'],
        forbiddenKeywords: ['odd'],
      },
      {
        label: 'Odd 13',
        stdin: '13\n',
        expectedStdout: 'Odd',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['odd'],
        forbiddenKeywords: ['even'],
      },
    ],
  },
  {
    id: '08_functions_05',
    number: 87,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q5',
    title: 'Factorial Using User-Defined Function',
    originalStatement:
      'Calculate the factorial of a number using a user-defined function.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define unsigned long long factorial(int n) to compute n! iteratively and return the result to main().',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Factorial = <value>" or negative error message.',
    algorithm: [
      'Define unsigned long long factorial(int n) multiplying 1..n.',
      'In main(), read integer n.',
      'If n < 0, print negative error message.',
      'Otherwise call factorial(n) and print the returned result.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start main()', detail: 'Read integer n', shape: 'start' },
      { id: 'n2', label: 'Is n < 0?', detail: 'Validate non-negative input', shape: 'decision' },
      { id: 'n3', label: 'Call factorial(n)', detail: 'Multiply 1..n in helper & return', shape: 'process' },
      { id: 'n4', label: 'Print Factorial & End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '6',
    sampleOutput: 'Factorial = 720',
    dryRun: [
      'factorial(6) computes 1*2*3*4*5*6 = 720 and returns 720 to main().',
    ],
    c17Solution: `#include <stdio.h>

unsigned long long factorial(int n) {
    unsigned long long f = 1;
    for (int i = 1; i <= n; i++) {
        f *= (unsigned long long)i;
    }
    return f;
}

int main() {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        printf("Factorial is not defined for negative integers\\n");
    } else {
        printf("Factorial = %llu\\n", factorial(n));
    }
    return 0;
}`,
    solutionExplanation:
      'Moving factorial calculation into factorial(n) lets any part of a program compute n! with one call.',
    requiredConstruct: 'function',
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
    ],
  },
  {
    id: '08_functions_06',
    number: 88,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q6',
    title: 'Prime Check Using User-Defined Function',
    originalStatement: 'Check whether a number is prime using a user-defined function.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define int isPrime(int n) returning 1 if n is prime and 0 otherwise, then call it from main().',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Prime" or "Not prime".',
    algorithm: [
      'Define int isPrime(int n): return 0 if n < 2; loop i = 2 while i * i <= n and return 0 if n % i == 0; return 1 otherwise.',
      'In main(), read integer n and print "Prime" if isPrime(n) else "Not prime".',
    ],
    flowchart: [
      { id: 'n1', label: 'Start main()', detail: 'Read integer n', shape: 'start' },
      { id: 'n2', label: 'Call isPrime(n)', detail: 'Check divisors 2..sqrt(n)', shape: 'decision' },
      { id: 'n3', label: 'Print Prime / Not prime', detail: 'Display result', shape: 'end' },
    ],
    sampleInput: '23',
    sampleOutput: 'Prime',
    dryRun: [
      'isPrime(23) tests i=2, 3, 4; none divide 23 -> returns 1 -> prints "Prime".',
    ],
    c17Solution: `#include <stdio.h>

int isPrime(int n) {
    if (n < 2) {
        return 0;
    }
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            return 0;
        }
    }
    return 1;
}

int main() {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (isPrime(n)) {
        printf("Prime\\n");
    } else {
        printf("Not prime\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Returning 0 early inside isPrime(n) eliminates the need for an extra break + flag variable.',
    requiredConstruct: 'function',
    judgeCases: [
      {
        label: 'Prime 23',
        stdin: '23\n',
        expectedStdout: 'Prime',
        matchType: 'text_keywords',
        requiredKeywords: ['prime'],
        forbiddenKeywords: ['not prime', 'not a prime'],
      },
      {
        label: 'Composite 18',
        stdin: '18\n',
        expectedStdout: 'Not prime',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },
  {
    id: '08_functions_07',
    number: 89,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q7',
    title: 'Sum of Digits Using User-Defined Function',
    originalStatement:
      'Find the sum of the digits of an integer using a user-defined function.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Write a function sumOfDigits(long long n) that sums the digits of n and returns the integer total.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Sum of digits = <value>".',
    algorithm: [
      'Define int sumOfDigits(long long n): convert negative n to positive, loop adding n % 10 and dividing n /= 10, return sum.',
      'In main(), read n, call sumOfDigits(n), and print the result.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start main()', detail: 'Read integer n', shape: 'start' },
      { id: 'n2', label: 'Call sumOfDigits(n)', detail: 'Loop digits in helper & return sum', shape: 'process' },
      { id: 'n3', label: 'Print Sum & End', detail: 'Display sum of digits', shape: 'end' },
    ],
    sampleInput: '954',
    sampleOutput: 'Sum of digits = 18',
    dryRun: [
      'sumOfDigits(954) sums 4 + 5 + 9 = 18 and returns 18.',
    ],
    c17Solution: `#include <stdio.h>

int sumOfDigits(long long n) {
    int sum = 0;
    if (n < 0) {
        n = -n;
    }
    while (n > 0) {
        sum += (int)(n % 10);
        n /= 10;
    }
    return sum;
}

int main() {
    long long n;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    printf("Sum of digits = %d\\n", sumOfDigits(n));
    return 0;
}`,
    solutionExplanation:
      'Because n is passed by value, modifying n inside sumOfDigits does not affect the caller’s variable.',
    requiredConstruct: 'function',
    judgeCases: [
      {
        label: '954 -> 18',
        stdin: '954\n',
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
    ],
  },
  {
    id: '08_functions_08',
    number: 90,
    topicId: '08_functions',
    topicName: 'Functions',
    sourceRef: 'Topic 08 · Q8',
    title: 'Area of Circle, Rectangle & Triangle Using Functions',
    originalStatement:
      'Calculate the area of a circle, rectangle and triangle using separate user-defined functions.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define three separate functions: circleArea(r), rectangleArea(l, w), and triangleArea(b, h). Read the dimensions and print all three areas formatted to 2 decimals.',
    inputFormat: 'Radius r, rectangle length l and width w, and triangle base b and height h.',
    outputFormat: 'Circle Area, Rectangle Area, and Triangle Area formatted to 2 decimals.',
    algorithm: [
      'Define circleArea(r) = 3.141592653589793 * r * r.',
      'Define rectangleArea(l, w) = l * w.',
      'Define triangleArea(b, h) = 0.5 * b * h.',
      'Read r, l, w, b, h in main(), call each function, and print all three areas.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start main()', detail: 'Read r, l, w, b, h', shape: 'start' },
      { id: 'n2', label: 'Call 3 area functions', detail: 'circleArea, rectangleArea, triangleArea', shape: 'process' },
      { id: 'n3', label: 'Print Areas & End', detail: 'Display all three results', shape: 'end' },
    ],
    sampleInput: '7 5 4 6 3',
    sampleOutput:
      'Circle Area = 153.94\nRectangle Area = 20.00\nTriangle Area = 9.00',
    dryRun: [
      'circleArea(7) = pi*49 = 153.94.',
      'rectangleArea(5, 4) = 20.00.',
      'triangleArea(6, 3) = 0.5*6*3 = 9.00.',
    ],
    c17Solution: `#include <stdio.h>

double circleArea(double radius) {
    const double PI = 3.141592653589793;
    return PI * radius * radius;
}

double rectangleArea(double length, double width) {
    return length * width;
}

double triangleArea(double base, double height) {
    return 0.5 * base * height;
}

int main() {
    double r, l, w, b, h;
    printf("Enter radius of circle: ");
    if (scanf("%lf", &r) != 1) {
        return 0;
    }
    printf("Enter length of rectangle: ");
    if (scanf("%lf", &l) != 1) {
        return 0;
    }
    printf("Enter width of rectangle: ");
    if (scanf("%lf", &w) != 1) {
        return 0;
    }
    printf("Enter base of triangle: ");
    if (scanf("%lf", &b) != 1) {
        return 0;
    }
    printf("Enter height of triangle: ");
    if (scanf("%lf", &h) != 1) {
        return 0;
    }
    printf("Circle Area = %.2f\\n", circleArea(r));
    printf("Rectangle Area = %.2f\\n", rectangleArea(l, w));
    printf("Triangle Area = %.2f\\n", triangleArea(b, h));
    return 0;
}`,
    solutionExplanation:
      'Each geometric formula lives in its own dedicated double-returning function.',
    requiredConstruct: 'function',
    judgeCases: [
      {
        label: 'r=7, rect=5x4, tri=6x3',
        stdin: '7 5 4 6 3\n',
        expectedStdout:
          'Circle Area = 153.94\nRectangle Area = 20.00\nTriangle Area = 9.00',
        matchType: 'number_sequence',
        expectedNumbers: [153.94, 20, 9],
      },
      {
        label: 'r=10, rect=8x2, tri=10x5',
        stdin: '10 8 2 10 5\n',
        expectedStdout:
          'Circle Area = 314.16\nRectangle Area = 16.00\nTriangle Area = 25.00',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [314.16, 16, 25],
      },
    ],
  },

  // =========================================================
  // TOPIC 09: RECURSION (8 questions)
  // =========================================================
  {
    id: '09_recursion_01',
    number: 91,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q1',
    title: 'Recursive Factorial Function',
    originalStatement:
      'Write a recursive C function to calculate the factorial of a given number.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Write a recursive function factorial(int n) where factorial(0) = factorial(1) = 1 (base case) and factorial(n) = n * factorial(n - 1).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Factorial = <value>" or negative error message.',
    algorithm: [
      'Define recursive function factorial(int n): if n <= 1 return 1; else return n * factorial(n - 1).',
      'In main(), read integer n.',
      'If n < 0, print negative error message.',
      'Else call factorial(n) and print the result.',
    ],
    flowchart: [
      { id: 'n1', label: 'factorial(n)', detail: 'Recursive call entry', shape: 'start' },
      { id: 'n2', label: 'Base case: n <= 1?', detail: 'Stop recursion if true', shape: 'decision' },
      { id: 'n3', label: 'Return 1 (base)', detail: 'Base value returned', shape: 'process' },
      { id: 'n4', label: 'Return n * factorial(n - 1)', detail: 'Recursive step', shape: 'process' },
      { id: 'n5', label: 'End in main()', detail: 'Print result', shape: 'end' },
    ],
    sampleInput: '5',
    sampleOutput: 'Factorial = 120',
    dryRun: [
      'factorial(5) -> 5 * factorial(4) -> ... -> 5 * 4 * 3 * 2 * 1 = 120.',
    ],
    c17Solution: `#include <stdio.h>

unsigned long long factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return (unsigned long long)n * factorial(n - 1);
}

int main() {
    int n;
    printf("Enter a number: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        printf("Factorial is not defined for negative integers\\n");
    } else {
        printf("Factorial = %llu\\n", factorial(n));
    }
    return 0;
}`,
    solutionExplanation:
      'Base case n <= 1 guarantees both 0! and 1! return 1 while every positive n > 1 decreases toward 1.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: 'Recursive factorial of 5',
        stdin: '5\n',
        expectedStdout: 'Factorial = 120',
        matchType: 'number_exact',
        expectedNumbers: [120],
      },
      {
        label: 'Base case 0!',
        stdin: '0\n',
        expectedStdout: 'Factorial = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
    ],
  },
  {
    id: '09_recursion_02',
    number: 92,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q2',
    title: 'Recursive nth Fibonacci Number',
    originalStatement:
      'Write a recursive C program to calculate the nth Fibonacci number.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define a recursive function fib(int n) with base cases fib(0) = 0, fib(1) = 1, and recursive case fib(n) = fib(n - 1) + fib(n - 2).',
    inputFormat: 'A single non-negative integer n (0-indexed Fibonacci term).',
    outputFormat: 'Print "Fibonacci = <value>".',
    algorithm: [
      'Define long long fib(int n): if n <= 0 return 0; if n == 1 return 1; return fib(n - 1) + fib(n - 2).',
      'In main(), read n.',
      'Print fib(n) and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'fib(n)', detail: 'Recursive entry', shape: 'start' },
      { id: 'n2', label: 'Base case: n == 0 or n == 1?', detail: 'Return 0 or 1', shape: 'decision' },
      { id: 'n3', label: 'Return fib(n-1) + fib(n-2)', detail: 'Combine two recursive subcalls', shape: 'process' },
      { id: 'n4', label: 'Print & End', detail: 'Display nth Fibonacci term', shape: 'end' },
    ],
    sampleInput: '7',
    sampleOutput: 'Fibonacci = 13',
    dryRun: [
      'Sequence 0-indexed: F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7)=13.',
      'fib(7) = fib(6) + fib(5) = 8 + 5 = 13.',
    ],
    c17Solution: `#include <stdio.h>

long long fib(int n) {
    if (n <= 0) {
        return 0;
    }
    if (n == 1) {
        return 1;
    }
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n;
    printf("Enter term index: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    printf("Fibonacci = %lld\\n", fib(n));
    return 0;
}`,
    solutionExplanation:
      'Two base cases (n == 0 and n == 1) stop the two-branch recursion fib(n - 1) + fib(n - 2).',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: 'F(7) = 13',
        stdin: '7\n',
        expectedStdout: 'Fibonacci = 13',
        matchType: 'number_exact',
        expectedNumbers: [13],
      },
      {
        label: 'Base case F(0) = 0',
        stdin: '0\n',
        expectedStdout: 'Fibonacci = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'F(10) = 55',
        stdin: '10\n',
        expectedStdout: 'Fibonacci = 55',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [55],
      },
    ],
  },
  {
    id: '09_recursion_03',
    number: 93,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q3',
    title: 'Recursive Sum of First n Natural Numbers',
    originalStatement:
      'Write a recursive C function to find the sum of the first n natural numbers.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define sumNatural(int n) recursively with base case n <= 0 returning 0 and recursive step n + sumNatural(n - 1).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Sum = <value>".',
    algorithm: [
      'Define long long sumNatural(int n): if n <= 0 return 0; else return n + sumNatural(n - 1).',
      'In main(), read n.',
      'Call sumNatural(n) and print the result.',
    ],
    flowchart: [
      { id: 'n1', label: 'sumNatural(n)', detail: 'Recursive entry', shape: 'start' },
      { id: 'n2', label: 'Is n <= 0?', detail: 'Base case check', shape: 'decision' },
      { id: 'n3', label: 'Return n + sumNatural(n - 1)', detail: 'Recursive addition', shape: 'process' },
      { id: 'n4', label: 'Print Sum & End', detail: 'Display result', shape: 'end' },
    ],
    sampleInput: '10',
    sampleOutput: 'Sum = 55',
    dryRun: [
      'sumNatural(10) = 10 + sumNatural(9) = ... = 10+9+8+7+6+5+4+3+2+1+0 = 55.',
    ],
    c17Solution: `#include <stdio.h>

long long sumNatural(int n) {
    if (n <= 0) {
        return 0;
    }
    return (long long)n + sumNatural(n - 1);
}

int main() {
    int n;
    printf("Enter a positive integer: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    printf("Sum = %lld\\n", sumNatural(n));
    return 0;
}`,
    solutionExplanation:
      'Reduces n by 1 on every recursive call until reaching the base case n <= 0.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: 'Sum 1..10',
        stdin: '10\n',
        expectedStdout: 'Sum = 55',
        matchType: 'number_exact',
        expectedNumbers: [55],
      },
      {
        label: 'Base case 0',
        stdin: '0\n',
        expectedStdout: 'Sum = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '09_recursion_04',
    number: 94,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q4',
    title: 'Recursive Power Function (x^n)',
    originalStatement:
      'Write a recursive C program to calculate x^n, where x and n are given by the user.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define a recursive power(double x, int n) function where x^0 = 1 (base case), x^n = x * power(x, n - 1) for n > 0, and negative exponents compute 1.0 / power(x, -n).',
    inputFormat: 'Base x and integer exponent n.',
    outputFormat: 'Print "Power = <value>" (exact integer or 2 decimal places when fractional).',
    algorithm: [
      'Define double power(double x, int n):',
      'Base case: if n == 0 return 1.0.',
      'If n < 0 return 1.0 / power(x, -n).',
      'Otherwise return x * power(x, n - 1).',
      'In main(), read x and n and print power(x, n).',
    ],
    flowchart: [
      { id: 'n1', label: 'power(x, n)', detail: 'Recursive entry', shape: 'start' },
      { id: 'n2', label: 'Is n == 0?', detail: 'Base case -> return 1.0', shape: 'decision' },
      { id: 'n3', label: 'Return x * power(x, n-1)', detail: 'Recursive multiplication', shape: 'process' },
      { id: 'n4', label: 'Print Power & End', detail: 'Display x^n', shape: 'end' },
    ],
    sampleInput: '3 4',
    sampleOutput: 'Power = 81.00',
    dryRun: [
      'power(3, 4) -> 3 * power(3, 3) -> 3 * 3 * power(3, 2) -> ... -> 81.00.',
    ],
    c17Solution: `#include <stdio.h>

double power(double x, int n) {
    if (n == 0) {
        return 1.0;
    }
    if (n < 0) {
        return 1.0 / power(x, -n);
    }
    return x * power(x, n - 1);
}

int main() {
    double x;
    int n;
    printf("Enter base: ");
    if (scanf("%lf", &x) != 1) {
        return 0;
    }
    printf("Enter exponent: ");
    if (scanf("%d", &n) != 1) {
        return 0;
    }
    printf("Power = %.2f\\n", power(x, n));
    return 0;
}`,
    solutionExplanation:
      'Base case n == 0 returns 1.0, and each positive step multiplies by x once as n decreases.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: '3^4 = 81',
        stdin: '3 4\n',
        expectedStdout: 'Power = 81.00',
        matchType: 'float_approx',
        expectedNumbers: [81],
        floatTolerance: 0.05,
      },
      {
        label: '5^0 = 1',
        stdin: '5 0\n',
        expectedStdout: 'Power = 1.00',
        isHidden: true,
        matchType: 'float_approx',
        expectedNumbers: [1],
        floatTolerance: 0.05,
      },
    ],
  },
  {
    id: '09_recursion_05',
    number: 95,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q5',
    title: 'Recursive Sum of Digits',
    originalStatement:
      'Write a recursive C function to find the sum of the digits of a given integer.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Define sumDigits(long long n) recursively: base case n == 0 returns 0; recursive step returns (n % 10) + sumDigits(n / 10).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Sum of digits = <value>".',
    algorithm: [
      'Define int sumDigits(long long n): if n == 0 return 0; else return (int)(n % 10) + sumDigits(n / 10).',
      'In main(), read n; convert negative n to positive magnitude.',
      'Print sumDigits(n) and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'sumDigits(n)', detail: 'Recursive entry', shape: 'start' },
      { id: 'n2', label: 'Is n == 0?', detail: 'Base case -> return 0', shape: 'decision' },
      { id: 'n3', label: 'Return n%10 + sumDigits(n/10)', detail: 'Add last digit & recurse', shape: 'process' },
      { id: 'n4', label: 'Print Sum & End', detail: 'Display sum of digits', shape: 'end' },
    ],
    sampleInput: '2584',
    sampleOutput: 'Sum of digits = 19',
    dryRun: [
      'sumDigits(2584) = 4 + sumDigits(258) = 4 + 8 + sumDigits(25) = 4 + 8 + 5 + 2 + 0 = 19.',
    ],
    c17Solution: `#include <stdio.h>

int sumDigits(long long n) {
    if (n < 0) {
        n = -n;
    }
    if (n == 0) {
        return 0;
    }
    return (int)(n % 10) + sumDigits(n / 10);
}

int main() {
    long long n;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    printf("Sum of digits = %d\\n", sumDigits(n));
    return 0;
}`,
    solutionExplanation:
      'Splits off the last digit with n % 10 and passes the remaining prefix n / 10 to the recursive call.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: '2584 -> 19',
        stdin: '2584\n',
        expectedStdout: 'Sum of digits = 19',
        matchType: 'number_exact',
        expectedNumbers: [19],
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
    id: '09_recursion_06',
    number: 96,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q6',
    title: 'Recursive Integer Reversal',
    originalStatement: 'Write a recursive C program to reverse a given integer.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Use a recursive helper reverseRec(long long n, long long acc) that shifts acc * 10 + (n % 10) as it recurses on n / 10 until n == 0.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Reverse = <value>".',
    algorithm: [
      'Define long long reverseHelper(long long n, long long acc):',
      'Base case: if n == 0 return acc.',
      'Recursive step: return reverseHelper(n / 10, acc * 10 + (n % 10)).',
      'In main(), handle sign if n < 0, call reverseHelper(mag, 0), and print result.',
    ],
    flowchart: [
      { id: 'n1', label: 'reverseHelper(n, acc)', detail: 'Start with acc = 0', shape: 'start' },
      { id: 'n2', label: 'Is n == 0?', detail: 'Base case returns acc', shape: 'decision' },
      { id: 'n3', label: 'reverseHelper(n/10, acc*10 + n%10)', detail: 'Append last digit & recurse', shape: 'process' },
      { id: 'n4', label: 'Print Reverse & End', detail: 'Apply sign and print', shape: 'end' },
    ],
    sampleInput: '1973',
    sampleOutput: 'Reverse = 3791',
    dryRun: [
      'reverseHelper(1973, 0) -> (197, 3) -> (19, 37) -> (1, 379) -> (0, 3791) -> returns 3791.',
    ],
    c17Solution: `#include <stdio.h>

long long reverseHelper(long long n, long long acc) {
    if (n == 0) {
        return acc;
    }
    return reverseHelper(n / 10, acc * 10 + (n % 10));
}

int main() {
    long long n, mag, rev;
    printf("Enter an integer: ");
    if (scanf("%lld", &n) != 1) {
        return 0;
    }
    if (n < 0) {
        mag = -n;
    } else {
        mag = n;
    }
    rev = reverseHelper(mag, 0);
    if (n < 0) {
        rev = -rev;
    }
    printf("Reverse = %lld\\n", rev);
    return 0;
}`,
    solutionExplanation:
      'Passing the accumulator acc as a parameter keeps the recursion clean without relying on mutable static/global state.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: '1973 -> 3791',
        stdin: '1973\n',
        expectedStdout: 'Reverse = 3791',
        matchType: 'number_exact',
        expectedNumbers: [3791],
      },
      {
        label: 'Negative -405',
        stdin: '-405\n',
        expectedStdout: 'Reverse = -504',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-504],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Reverse = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
    ],
  },
  {
    id: '09_recursion_07',
    number: 97,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q7',
    title: 'Recursive GCD Using Euclidean Algorithm',
    originalStatement:
      'Write a recursive C function to find the Greatest Common Divisor (GCD) of two integers.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Use Euclid’s recursive identity: gcd(a, 0) = |a| (base case) and gcd(a, b) = gcd(b, a % b).',
    inputFormat: 'Two integers a and b.',
    outputFormat: 'Print "GCD = <value>".',
    algorithm: [
      'Define int gcd(int a, int b):',
      'Normalize negatives to positive magnitude.',
      'Base case: if b == 0 return a.',
      'Recursive step: return gcd(b, a % b).',
      'In main(), read a and b and print gcd(a, b).',
    ],
    flowchart: [
      { id: 'n1', label: 'gcd(a, b)', detail: 'Recursive Euclidean entry', shape: 'start' },
      { id: 'n2', label: 'Is b == 0?', detail: 'Base case returns a', shape: 'decision' },
      { id: 'n3', label: 'Return gcd(b, a % b)', detail: 'Euclidean reduction step', shape: 'process' },
      { id: 'n4', label: 'Print GCD & End', detail: 'Display GCD', shape: 'end' },
    ],
    sampleInput: '48 18',
    sampleOutput: 'GCD = 6',
    dryRun: [
      'gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> returns 6.',
    ],
    c17Solution: `#include <stdio.h>

int gcd(int a, int b) {
    if (a < 0) {
        a = -a;
    }
    if (b < 0) {
        b = -b;
    }
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}

int main() {
    int a, b;
    printf("Enter first integer: ");
    if (scanf("%d", &a) != 1) {
        return 0;
    }
    printf("Enter second integer: ");
    if (scanf("%d", &b) != 1) {
        return 0;
    }
    printf("GCD = %d\\n", gcd(a, b));
    return 0;
}`,
    solutionExplanation:
      'Euclid’s recursive algorithm converges quickly because a % b is always strictly smaller than b.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: 'GCD(48, 18) = 6',
        stdin: '48 18\n',
        expectedStdout: 'GCD = 6',
        matchType: 'number_exact',
        expectedNumbers: [6],
      },
      {
        label: 'Coprime GCD(17, 13) = 1',
        stdin: '17 13\n',
        expectedStdout: 'GCD = 1',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [1],
      },
      {
        label: 'Zero operand GCD(0, 15) = 15',
        stdin: '0 15\n',
        expectedStdout: 'GCD = 15',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [15],
      },
    ],
  },
  {
    id: '09_recursion_08',
    number: 98,
    topicId: '09_recursion',
    topicName: 'Recursion',
    sourceRef: 'Topic 09 · Q8',
    title: 'Recursive Decimal to Binary Conversion',
    originalStatement:
      'Write a recursive C function to convert a decimal number into its binary representation.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Recursively divide the non-negative decimal integer n by 2 before printing n % 2 so binary bits print from most significant bit to least significant bit.',
    inputFormat: 'A single non-negative integer n.',
    outputFormat: 'Print "Binary = <bits>".',
    algorithm: [
      'Define void printBinary(unsigned int n):',
      'If n > 1, recursively call printBinary(n / 2).',
      'Print n % 2.',
      'In main(), read n and print "Binary = " followed by printBinary(n).',
    ],
    flowchart: [
      { id: 'n1', label: 'printBinary(n)', detail: 'Recursive entry', shape: 'start' },
      { id: 'n2', label: 'Is n > 1?', detail: 'Recurse before printing remainder', shape: 'decision' },
      { id: 'n3', label: 'printBinary(n / 2)', detail: 'Process higher bits first', shape: 'process' },
      { id: 'n4', label: 'Print n % 2 & End', detail: 'Prints bits on unwind', shape: 'end' },
    ],
    sampleInput: '13',
    sampleOutput: 'Binary = 1101',
    dryRun: [
      'printBinary(13) calls printBinary(6) -> printBinary(3) -> printBinary(1).',
      'Unwinding prints: 1%2=1, 3%2=1, 6%2=0, 13%2=1 -> "1101".',
    ],
    c17Solution: `#include <stdio.h>

void printBinary(unsigned int n) {
    if (n > 1) {
        printBinary(n / 2);
    }
    printf("%u", n % 2);
}

int main() {
    unsigned int n;
    printf("Enter a non-negative integer: ");
    if (scanf("%u", &n) != 1) {
        return 0;
    }
    printf("Binary = ");
    printBinary(n);
    printf("\\n");
    return 0;
}`,
    solutionExplanation:
      'Recursing BEFORE printing n % 2 reverses the division remainder order automatically using the call stack.',
    requiredConstruct: 'recursion',
    judgeCases: [
      {
        label: '13 -> 1101',
        stdin: '13\n',
        expectedStdout: 'Binary = 1101',
        matchType: 'number_exact',
        expectedNumbers: [1101],
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Binary = 0',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [0],
      },
      {
        label: 'Power of two 16 -> 10000',
        stdin: '16\n',
        expectedStdout: 'Binary = 10000',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [10000],
      },
    ],
  },
];
