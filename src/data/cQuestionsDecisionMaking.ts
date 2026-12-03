import { CQuestionRecord } from '../types';

export const C_QUESTIONS_DECISION_MAKING: CQuestionRecord[] = [
  // =========================================================
  // TOPIC 01: IF & IF-ELSE STATEMENTS (9 deduplicated)
  // =========================================================
  {
    id: '01_if_else_01',
    number: 1,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q1',
    title: 'Check Positive Number',
    originalStatement: 'Input a number and check whether it is positive.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer from the user and determine whether it is strictly greater than 0. Zero and negative numbers are not positive.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Positive" if n > 0; otherwise print "Not positive".',
    algorithm: [
      'Start the program and declare an integer variable n.',
      'Read the value of n from standard input.',
      'Check if n > 0.',
      'If true, display "Positive"; otherwise display "Not positive".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n using scanf', shape: 'process' },
      { id: 'n3', label: 'Is n > 0?', detail: 'Test relational condition n > 0', shape: 'decision' },
      { id: 'n4', label: 'Display Output', detail: 'True -> "Positive" | False -> "Not positive"', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '15',
    sampleOutput: 'Positive',
    dryRun: [
      'Input read: n = 15.',
      'Check condition (n > 0): 15 > 0 evaluates to true (1).',
      'Execute the if branch: print "Positive".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n > 0) {
        printf("Positive\\n");
    } else {
        printf("Not positive\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'The condition n > 0 separates strictly positive numbers from zero and negative integers using an if-else statement.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Positive integer',
        stdin: '15\n',
        expectedStdout: 'Positive',
        matchType: 'text_keywords',
        requiredKeywords: ['positive'],
        forbiddenKeywords: ['not positive', 'non-positive', 'negative'],
        failureHint: 'For positive inputs like 15, print "Positive".',
      },
      {
        label: 'Zero boundary',
        stdin: '0\n',
        expectedStdout: 'Not positive',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not positive'],
        failureHint: '0 is neither positive nor negative, so 0 should output "Not positive".',
      },
      {
        label: 'Negative integer',
        stdin: '-9\n',
        expectedStdout: 'Not positive',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not positive'],
        failureHint: 'Negative integers must output "Not positive".',
      },
    ],
  },
  {
    id: '01_if_else_02',
    number: 2,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q2 (merged with Q9)',
    title: 'Check Divisibility by 5',
    originalStatement: 'Input a number and check whether it is divisible by 5.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer and check whether dividing it by 5 leaves a remainder of 0.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Divisible by 5" if n % 5 == 0; otherwise print "Not divisible by 5".',
    algorithm: [
      'Start and declare an integer n.',
      'Read n using scanf.',
      'Compute the remainder n % 5 and check if it equals 0.',
      'If true, print "Divisible by 5"; otherwise print "Not divisible by 5".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n % 5 == 0?', detail: 'Check remainder on division by 5', shape: 'decision' },
      { id: 'n4', label: 'Print Result', detail: 'True -> "Divisible by 5" | False -> "Not divisible by 5"', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '35',
    sampleOutput: 'Divisible by 5',
    dryRun: [
      'Input read: n = 35.',
      'Compute remainder: 35 % 5 = 0.',
      'Condition 0 == 0 is true -> print "Divisible by 5".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n % 5 == 0) {
        printf("Divisible by 5\\n");
    } else {
        printf("Not divisible by 5\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'The modulo operator % computes the integer remainder. Any multiple of 5 (including 0 and -25) has n % 5 == 0.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Multiple of 5',
        stdin: '35\n',
        expectedStdout: 'Divisible by 5',
        matchType: 'text_keywords',
        requiredKeywords: ['divisible by 5'],
        forbiddenKeywords: ['not divisible'],
        failureHint: '35 is divisible by 5 because 35 % 5 == 0.',
      },
      {
        label: 'Non-multiple of 5',
        stdin: '22\n',
        expectedStdout: 'Not divisible by 5',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not divisible'],
        failureHint: 'Numbers with remainder != 0 should print "Not divisible by 5".',
      },
      {
        label: 'Negative multiple of 5',
        stdin: '-25\n',
        expectedStdout: 'Divisible by 5',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['divisible by 5'],
        forbiddenKeywords: ['not divisible'],
        failureHint: 'Negative multiples like -25 still satisfy n % 5 == 0.',
      },
    ],
  },
  {
    id: '01_if_else_03',
    number: 3,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q3',
    title: 'Display Pass for Marks 40 or Above',
    originalStatement: "Input a student's marks and display Pass if marks are 40 or above.",
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read a student’s marks as an integer. If the marks are 40 or higher, display "Pass". If below 40, nothing is displayed (simple if statement).',
    inputFormat: 'A single integer marks.',
    outputFormat: 'Print "Pass" when marks >= 40.',
    algorithm: [
      'Start and declare an integer variable marks.',
      'Read marks from the user.',
      'Check if marks >= 40.',
      'If true, print "Pass".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input marks', detail: 'Read integer marks', shape: 'process' },
      { id: 'n3', label: 'Is marks >= 40?', detail: 'Check passing threshold', shape: 'decision' },
      { id: 'n4', label: 'Display Pass', detail: 'Print "Pass" only if true', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '48',
    sampleOutput: 'Pass',
    dryRun: [
      'Input read: marks = 48.',
      'Check condition marks >= 40: 48 >= 40 is true.',
      'Print "Pass".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int marks;
    printf("Enter marks: ");
    scanf("%d", &marks);
    if (marks >= 40) {
        printf("Pass\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Uses a standalone if statement because the requirement only specifies printing Pass when marks are 40 or above.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Above passing mark',
        stdin: '48\n',
        expectedStdout: 'Pass',
        matchType: 'text_keywords',
        requiredKeywords: ['pass'],
        forbiddenKeywords: ['fail', 'not pass'],
      },
      {
        label: 'Exact boundary 40',
        stdin: '40\n',
        expectedStdout: 'Pass',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['pass'],
        forbiddenKeywords: ['fail'],
        failureHint: 'Use >= 40 (not > 40) so exactly 40 counts as Pass.',
      },
      {
        label: 'Below 40',
        stdin: '32\n',
        expectedStdout: '',
        isHidden: true,
        matchType: 'text_keywords',
        forbiddenKeywords: ['pass'],
        failureHint: 'Marks below 40 must not print "Pass".',
      },
    ],
  },
  {
    id: '01_if_else_04',
    number: 4,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q4',
    title: 'Even or Odd Number',
    originalStatement: 'Input a number and determine whether it is even or odd.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer and check if it is divisible by 2. If divisible by 2, print "Even"; otherwise print "Odd".',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Even" or "Odd".',
    algorithm: [
      'Start and declare an integer variable n.',
      'Read n using scanf.',
      'Test whether n % 2 == 0.',
      'If true, print "Even"; otherwise print "Odd".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n % 2 == 0?', detail: 'Check remainder mod 2', shape: 'decision' },
      { id: 'n4', label: 'Print Even / Odd', detail: 'True -> Even | False -> Odd', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '17',
    sampleOutput: 'Odd',
    dryRun: [
      'Input read: n = 17.',
      'Compute remainder: 17 % 2 = 1.',
      '1 == 0 is false -> execute else branch -> print "Odd".',
    ],
    c17Solution: `#include <stdio.h>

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
    solutionExplanation:
      'Checking n % 2 == 0 works for positive, zero, and negative integers in C to distinguish even integers from odd integers.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Odd positive',
        stdin: '17\n',
        expectedStdout: 'Odd',
        matchType: 'text_keywords',
        requiredKeywords: ['odd'],
        forbiddenKeywords: ['even'],
      },
      {
        label: 'Even zero',
        stdin: '0\n',
        expectedStdout: 'Even',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['even'],
        forbiddenKeywords: ['odd'],
      },
      {
        label: 'Negative odd',
        stdin: '-11\n',
        expectedStdout: 'Odd',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['odd'],
        forbiddenKeywords: ['even'],
      },
    ],
  },
  {
    id: '01_if_else_05',
    number: 5,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q5',
    title: 'Positive or Negative Number',
    originalStatement: 'Input a number and determine whether it is positive or negative.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read a number and report whether it is Positive, Negative, or Zero (handled gracefully when 0 is entered).',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Positive", "Negative", or "Zero".',
    algorithm: [
      'Start and read an integer n.',
      'If n > 0, print "Positive".',
      'Else if n < 0, print "Negative".',
      'Otherwise print "Zero".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n > 0?', detail: 'Check positive', shape: 'decision' },
      { id: 'n4', label: 'Is n < 0?', detail: 'If not positive, check negative', shape: 'decision' },
      { id: 'n5', label: 'Display Result', detail: 'Positive / Negative / Zero', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '-42',
    sampleOutput: 'Negative',
    dryRun: [
      'Input read: n = -42.',
      'Check n > 0: -42 > 0 is false.',
      'Check n < 0: -42 < 0 is true -> print "Negative".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n > 0) {
        printf("Positive\\n");
    } else if (n < 0) {
        printf("Negative\\n");
    } else {
        printf("Zero\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Checks n > 0 first and n < 0 second, cleanly separating positive, negative, and zero values.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Negative integer',
        stdin: '-42\n',
        expectedStdout: 'Negative',
        matchType: 'text_keywords',
        requiredKeywords: ['negative'],
        forbiddenKeywords: ['positive'],
      },
      {
        label: 'Positive integer',
        stdin: '25\n',
        expectedStdout: 'Positive',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['positive'],
        forbiddenKeywords: ['negative'],
      },
      {
        label: 'Zero edge case',
        stdin: '0\n',
        expectedStdout: 'Zero',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['zero'],
        forbiddenKeywords: ['negative', 'positive'],
        failureHint: '0 is neither positive nor negative; handle n == 0 explicitly.',
      },
    ],
  },
  {
    id: '01_if_else_06',
    number: 6,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q6',
    title: 'Greater of Two Numbers',
    originalStatement: 'Input two numbers and find the greater number.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read two integers a and b and output the greater number (or report if both are equal).',
    inputFormat: 'Two integers a and b separated by whitespace.',
    outputFormat: 'Print the greater integer (e.g., "Greater = 24") or "Both are equal".',
    algorithm: [
      'Start and declare two integers a and b.',
      'Read a and b from input.',
      'If a > b, print a as the greater number.',
      'Else if b > a, print b as the greater number.',
      'Otherwise print that both numbers are equal.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input a, b', detail: 'Read two integers', shape: 'process' },
      { id: 'n3', label: 'Is a > b?', detail: 'Compare a and b', shape: 'decision' },
      { id: 'n4', label: 'Is b > a?', detail: 'Check reverse or equal', shape: 'decision' },
      { id: 'n5', label: 'Print Greater', detail: 'Display greater value or equal', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '18 24',
    sampleOutput: 'Greater = 24',
    dryRun: [
      'Inputs read: a = 18, b = 24.',
      'Check a > b: 18 > 24 is false.',
      'Check b > a: 24 > 18 is true -> print "Greater = 24".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int a, b;
    printf("Enter first number: ");
    scanf("%d", &a);
    printf("Enter second number: ");
    scanf("%d", &b);
    if (a > b) {
        printf("Greater = %d\\n", a);
    } else if (b > a) {
        printf("Greater = %d\\n", b);
    } else {
        printf("Both are equal: %d\\n", a);
    }
    return 0;
}`,
    solutionExplanation:
      'Comparing a > b and b > a finds the larger number and avoids misleading output when a == b.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Second number larger',
        stdin: '18 24\n',
        expectedStdout: 'Greater = 24',
        matchType: 'number_exact',
        expectedNumbers: [24],
      },
      {
        label: 'First number larger',
        stdin: '91 45\n',
        expectedStdout: 'Greater = 91',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [91],
      },
      {
        label: 'Negative numbers',
        stdin: '-5 -12\n',
        expectedStdout: 'Greater = -5',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-5],
        failureHint: 'Between -5 and -12, -5 is greater.',
      },
    ],
  },
  {
    id: '01_if_else_07',
    number: 7,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q7',
    title: 'Voting Eligibility Check',
    originalStatement:
      "Input a person's age and determine whether the person is eligible to vote or not.",
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer age. A person aged 18 years or older is eligible to vote; anyone under 18 is not eligible.',
    inputFormat: 'A single integer age.',
    outputFormat: 'Print "Eligible to vote" if age >= 18; otherwise print "Not eligible to vote".',
    algorithm: [
      'Start and declare an integer variable age.',
      'Read age from input.',
      'Check if age >= 18.',
      'If true, print "Eligible to vote"; otherwise print "Not eligible to vote".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input age', detail: 'Read integer age', shape: 'process' },
      { id: 'n3', label: 'Is age >= 18?', detail: 'Check legal voting age', shape: 'decision' },
      { id: 'n4', label: 'Print Result', detail: 'Eligible to vote / Not eligible to vote', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '18',
    sampleOutput: 'Eligible to vote',
    dryRun: [
      'Input read: age = 18.',
      'Check age >= 18: 18 >= 18 is true.',
      'Print "Eligible to vote".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int age;
    printf("Enter age: ");
    scanf("%d", &age);
    if (age >= 18) {
        printf("Eligible to vote\\n");
    } else {
        printf("Not eligible to vote\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Using age >= 18 ensures someone who is exactly 18 years old is included as eligible.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Exact age 18',
        stdin: '18\n',
        expectedStdout: 'Eligible to vote',
        matchType: 'text_keywords',
        requiredKeywords: ['eligible'],
        forbiddenKeywords: ['not eligible'],
      },
      {
        label: 'Minor age 16',
        stdin: '16\n',
        expectedStdout: 'Not eligible to vote',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not eligible'],
      },
      {
        label: 'Adult age 30',
        stdin: '30\n',
        expectedStdout: 'Eligible to vote',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['eligible'],
        forbiddenKeywords: ['not eligible'],
      },
    ],
  },
  {
    id: '01_if_else_08',
    number: 8,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q8',
    title: 'Pass or Fail Check (Passing Mark 40)',
    originalStatement:
      'Input marks and determine whether the student has passed or failed. Consider 40 as the passing mark.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read student marks. Display "Passed" if marks >= 40, and display "Failed" if marks < 40.',
    inputFormat: 'A single integer marks.',
    outputFormat: 'Print "Passed" or "Failed".',
    algorithm: [
      'Start and read integer marks.',
      'If marks >= 40, print "Passed".',
      'Else print "Failed".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input marks', detail: 'Read integer marks', shape: 'process' },
      { id: 'n3', label: 'Is marks >= 40?', detail: 'Compare with passing mark 40', shape: 'decision' },
      { id: 'n4', label: 'Print Passed / Failed', detail: 'Display outcome', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '39',
    sampleOutput: 'Failed',
    dryRun: [
      'Input read: marks = 39.',
      'Check marks >= 40: 39 >= 40 is false.',
      'Execute else branch: print "Failed".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int marks;
    printf("Enter marks: ");
    scanf("%d", &marks);
    if (marks >= 40) {
        printf("Passed\\n");
    } else {
        printf("Failed\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'The if-else statement covers both outcomes: 40 and above passes; anything strictly below 40 fails.',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Just below passing',
        stdin: '39\n',
        expectedStdout: 'Failed',
        matchType: 'text_keywords',
        requiredKeywords: ['fail'],
        forbiddenKeywords: ['pass'],
      },
      {
        label: 'Exact passing mark 40',
        stdin: '40\n',
        expectedStdout: 'Passed',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['pass'],
        forbiddenKeywords: ['fail'],
      },
      {
        label: 'High score',
        stdin: '88\n',
        expectedStdout: 'Passed',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['pass'],
        forbiddenKeywords: ['fail'],
      },
    ],
  },
  {
    id: '01_if_else_10',
    number: 9,
    topicId: '01_if_else',
    topicName: 'If & If-Else Statements',
    sourceRef: 'Topic 01 · Q10',
    title: 'Leap Year Check',
    originalStatement: 'Input a year and determine whether it is a leap year or not.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'A year is a leap year if it is divisible by 400, OR if it is divisible by 4 and NOT divisible by 100 (for example, 1900 is not a leap year, while 2000 and 2024 are leap years).',
    inputFormat: 'A single integer year.',
    outputFormat: 'Print "Leap year" or "Not a leap year".',
    algorithm: [
      'Start and read integer year.',
      'Evaluate the leap-year rule: (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0).',
      'If true, print "Leap year".',
      'Otherwise print "Not a leap year".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input year', detail: 'Read integer year', shape: 'process' },
      { id: 'n3', label: 'Divisible by 400 OR (by 4 & not 100)?', detail: 'Apply Gregorian leap rule', shape: 'decision' },
      { id: 'n4', label: 'Print Result', detail: 'Leap year / Not a leap year', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '2024',
    sampleOutput: 'Leap year',
    dryRun: [
      'Input read: year = 2024.',
      '2024 % 400 == 0 is false.',
      '2024 % 4 == 0 (true) && 2024 % 100 != 0 (true) -> overall true.',
      'Print "Leap year".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int year;
    printf("Enter a year: ");
    scanf("%d", &year);
    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
        printf("Leap year\\n");
    } else {
        printf("Not a leap year\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Century years like 1900 are divisible by 4 and 100, so they are excluded unless divisible by 400 (like 2000).',
    requiredConstruct: 'if_else',
    judgeCases: [
      {
        label: 'Standard leap year',
        stdin: '2024\n',
        expectedStdout: 'Leap year',
        matchType: 'text_keywords',
        requiredKeywords: ['leap'],
        forbiddenKeywords: ['not a leap', 'not leap'],
      },
      {
        label: 'Century non-leap year 1900',
        stdin: '1900\n',
        expectedStdout: 'Not a leap year',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
        failureHint: 'Century years like 1900 are NOT leap years unless divisible by 400.',
      },
      {
        label: 'Century leap year 2000',
        stdin: '2000\n',
        expectedStdout: 'Leap year',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['leap'],
        forbiddenKeywords: ['not a leap', 'not leap'],
        failureHint: 'Years divisible by 400 (such as 2000) ARE leap years.',
      },
      {
        label: 'Regular non-leap year',
        stdin: '2023\n',
        expectedStdout: 'Not a leap year',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not'],
      },
    ],
  },

  // =========================================================
  // TOPIC 02: NESTED IF STATEMENTS (9 questions)
  // =========================================================
  {
    id: '02_nested_if_01',
    number: 10,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q1',
    title: 'Largest of Three Numbers (Nested If)',
    originalStatement: 'Find the largest of three numbers using nested if.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read three integers a, b, and c, and determine the maximum value by nesting one if-else inside another.',
    inputFormat: 'Three integers a, b, and c.',
    outputFormat: 'Print the largest integer (e.g., "Largest = 30").',
    algorithm: [
      'Start and read integers a, b, and c.',
      'Compare a >= b.',
      'If true, nest a check: if a >= c then largest is a, else largest is c.',
      'If false, nest a check: if b >= c then largest is b, else largest is c.',
      'Print the largest value and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input a, b, c', detail: 'Read three integers', shape: 'process' },
      { id: 'n3', label: 'Is a >= b?', detail: 'Outer comparison', shape: 'decision' },
      { id: 'n4', label: 'Compare winner with c', detail: 'Inner nested if (a>=c or b>=c)', shape: 'decision' },
      { id: 'n5', label: 'Display Largest', detail: 'Print maximum value', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '14 30 22',
    sampleOutput: 'Largest = 30',
    dryRun: [
      'Inputs read: a = 14, b = 30, c = 22.',
      'Outer check a >= b: 14 >= 30 is false -> enter else branch.',
      'Inner check b >= c: 30 >= 22 is true -> Largest = 30.',
    ],
    c17Solution: `#include <stdio.h>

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
    solutionExplanation:
      'Outer if compares a and b; each branch then nests an inner if comparing the winner against c.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Middle value largest',
        stdin: '14 30 22\n',
        expectedStdout: 'Largest = 30',
        matchType: 'number_exact',
        expectedNumbers: [30],
      },
      {
        label: 'First value largest',
        stdin: '99 12 45\n',
        expectedStdout: 'Largest = 99',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [99],
      },
      {
        label: 'Negative values',
        stdin: '-10 -3 -25\n',
        expectedStdout: 'Largest = -3',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [-3],
      },
    ],
  },
  {
    id: '02_nested_if_02',
    number: 11,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q2',
    title: 'Smallest of Three Numbers (Nested If)',
    originalStatement: 'Find the smallest of three numbers using nested if.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read three integers a, b, and c, and find the minimum value using nested if-else statements.',
    inputFormat: 'Three integers a, b, and c.',
    outputFormat: 'Print the smallest integer (e.g., "Smallest = 7").',
    algorithm: [
      'Start and read integers a, b, and c.',
      'Check if a <= b.',
      'If true, inside nested if check a <= c -> smallest is a, else c.',
      'If false, inside nested if check b <= c -> smallest is b, else c.',
      'Print the smallest value and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input a, b, c', detail: 'Read three integers', shape: 'process' },
      { id: 'n3', label: 'Is a <= b?', detail: 'Outer comparison', shape: 'decision' },
      { id: 'n4', label: 'Compare smaller with c', detail: 'Inner nested if (a<=c or b<=c)', shape: 'decision' },
      { id: 'n5', label: 'Display Smallest', detail: 'Print minimum value', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '19 7 15',
    sampleOutput: 'Smallest = 7',
    dryRun: [
      'Inputs read: a = 19, b = 7, c = 15.',
      'Outer check a <= b: 19 <= 7 is false -> enter else branch.',
      'Inner check b <= c: 7 <= 15 is true -> Smallest = 7.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter first number: ");
    scanf("%d", &a);
    printf("Enter second number: ");
    scanf("%d", &b);
    printf("Enter third number: ");
    scanf("%d", &c);
    if (a <= b) {
        if (a <= c) {
            printf("Smallest = %d\\n", a);
        } else {
            printf("Smallest = %d\\n", c);
        }
    } else {
        if (b <= c) {
            printf("Smallest = %d\\n", b);
        } else {
            printf("Smallest = %d\\n", c);
        }
    }
    return 0;
}`,
    solutionExplanation:
      'Mirrors the nested comparison pattern using <= so equal numbers are also handled cleanly.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Middle value smallest',
        stdin: '19 7 15\n',
        expectedStdout: 'Smallest = 7',
        matchType: 'number_exact',
        expectedNumbers: [7],
      },
      {
        label: 'Last value smallest',
        stdin: '50 30 5\n',
        expectedStdout: 'Smallest = 5',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [5],
      },
      {
        label: 'Equal values',
        stdin: '10 10 20\n',
        expectedStdout: 'Smallest = 10',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [10],
      },
    ],
  },
  {
    id: '02_nested_if_03',
    number: 12,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q3',
    title: 'Largest of Three Numbers (Handling Ties)',
    originalStatement:
      'Find the largest of three numbers, considering the possibility that two or more numbers may be equal.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Find the maximum among three integers while reporting explicitly if all three numbers are equal or if two numbers tie for largest.',
    inputFormat: 'Three integers a, b, and c.',
    outputFormat: 'Display the largest value and note ties clearly.',
    algorithm: [
      'Start and read integers a, b, and c.',
      'If a == b and b == c, print that all three are equal.',
      'Otherwise use nested >= checks to determine the largest value.',
      'Print the largest value and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input a, b, c', detail: 'Read three integers', shape: 'process' },
      { id: 'n3', label: 'Are a == b == c?', detail: 'Check if all three equal', shape: 'decision' },
      { id: 'n4', label: 'Nested >= checks', detail: 'Find largest including ties', shape: 'decision' },
      { id: 'n5', label: 'Display Output', detail: 'Print largest value', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '25 25 10',
    sampleOutput: 'Largest = 25',
    dryRun: [
      'Inputs read: a = 25, b = 25, c = 10.',
      'Check a == b && b == c: false because 25 != 10.',
      'Check a >= b (25 >= 25 true) -> inner check a >= c (25 >= 10 true) -> Largest = 25.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter first number: ");
    scanf("%d", &a);
    printf("Enter second number: ");
    scanf("%d", &b);
    printf("Enter third number: ");
    scanf("%d", &c);
    if (a == b && b == c) {
        printf("All are equal, Largest = %d\\n", a);
    } else if (a >= b) {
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
    solutionExplanation:
      'Using >= instead of strict > prevents ties (such as 25, 25, 10) from falling into the wrong branch.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Two equal largest',
        stdin: '25 25 10\n',
        expectedStdout: 'Largest = 25',
        matchType: 'number_exact',
        expectedNumbers: [25],
      },
      {
        label: 'All equal',
        stdin: '8 8 8\n',
        expectedStdout: 'All are equal, Largest = 8',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [8],
      },
      {
        label: 'Two equal smaller than third',
        stdin: '10 10 30\n',
        expectedStdout: 'Largest = 30',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [30],
      },
    ],
  },
  {
    id: '02_nested_if_04',
    number: 13,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q4',
    title: 'Pass Check in Three Subjects',
    originalStatement:
      'Input marks in three subjects and check whether the student has passed all three subjects. Passing mark in each subject is 40.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read marks m1, m2, and m3. Using nested if statements, verify each subject individually has marks >= 40.',
    inputFormat: 'Three integer marks m1, m2, and m3.',
    outputFormat: 'Print "Passed all subjects" if every mark >= 40; otherwise print "Failed".',
    algorithm: [
      'Start and read marks m1, m2, m3.',
      'Check if m1 >= 40.',
      'Inside true branch, check if m2 >= 40.',
      'Inside that branch, check if m3 >= 40 -> print "Passed all subjects".',
      'In any false branch, print "Failed".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input m1, m2, m3', detail: 'Read marks for 3 subjects', shape: 'process' },
      { id: 'n3', label: 'm1 >= 40?', detail: 'Check subject 1', shape: 'decision' },
      { id: 'n4', label: 'm2 >= 40 and m3 >= 40?', detail: 'Nested checks for subjects 2 & 3', shape: 'decision' },
      { id: 'n5', label: 'Print Result', detail: 'Passed all subjects / Failed', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '55 40 72',
    sampleOutput: 'Passed all subjects',
    dryRun: [
      'Inputs read: m1 = 55, m2 = 40, m3 = 72.',
      'Check m1 >= 40: 55 >= 40 (true).',
      'Nested check m2 >= 40: 40 >= 40 (true).',
      'Nested check m3 >= 40: 72 >= 40 (true) -> print "Passed all subjects".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int m1, m2, m3;
    printf("Enter marks of first subject: ");
    scanf("%d", &m1);
    printf("Enter marks of second subject: ");
    scanf("%d", &m2);
    printf("Enter marks of third subject: ");
    scanf("%d", &m3);
    if (m1 >= 40) {
        if (m2 >= 40) {
            if (m3 >= 40) {
                printf("Passed all subjects\\n");
            } else {
                printf("Failed\\n");
            }
        } else {
            printf("Failed\\n");
        }
    } else {
        printf("Failed\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Nested if statements verify each subject sequentially: failing any single subject triggers the Failed branch.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'All passing including boundary 40',
        stdin: '55 40 72\n',
        expectedStdout: 'Passed all subjects',
        matchType: 'text_keywords',
        requiredKeywords: ['pass'],
        forbiddenKeywords: ['fail'],
      },
      {
        label: 'Failed one subject',
        stdin: '80 35 90\n',
        expectedStdout: 'Failed',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['fail'],
        forbiddenKeywords: ['pass'],
        failureHint: 'Even if the total average is high, failing one subject (< 40) means Failed.',
      },
      {
        label: 'Failed third subject',
        stdin: '60 65 39\n',
        expectedStdout: 'Failed',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['fail'],
        forbiddenKeywords: ['pass'],
      },
    ],
  },
  {
    id: '02_nested_if_05',
    number: 14,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q5',
    title: 'Pass All Subjects & Check Average >= 60',
    originalStatement:
      'If the student passes all subjects, check whether the average marks are 60 or above and display the appropriate message.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Read three subject marks (passing mark 40 in each). Only if the student passes all three subjects, compute their average and check whether average >= 60.0.',
    inputFormat: 'Three integer marks m1, m2, and m3.',
    outputFormat:
      'Print "Passed with First Division (Average >= 60)", "Passed (Average below 60)", or "Failed".',
    algorithm: [
      'Start and read marks m1, m2, m3.',
      'Check whether all three marks are >= 40.',
      'If false, print "Failed".',
      'If true, compute avg = (m1 + m2 + m3) / 3.0.',
      'Inside a nested if, check if avg >= 60.0 and print the matching distinction or pass message.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input m1, m2, m3', detail: 'Read 3 subject marks', shape: 'process' },
      { id: 'n3', label: 'All >= 40?', detail: 'Check passing in every subject', shape: 'decision' },
      { id: 'n4', label: 'Is average >= 60?', detail: 'Nested check on average', shape: 'decision' },
      { id: 'n5', label: 'Display Message', detail: 'First Division / Passed / Failed', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '70 65 55',
    sampleOutput: 'Passed with First Division (Average >= 60)',
    dryRun: [
      'Inputs read: m1 = 70, m2 = 65, m3 = 55.',
      'All marks >= 40 (true).',
      'Average = (70 + 65 + 55) / 3.0 = 63.33.',
      'Nested check 63.33 >= 60.0 is true -> Passed with First Division.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int m1, m2, m3;
    double avg;
    printf("Enter marks of first subject: ");
    scanf("%d", &m1);
    printf("Enter marks of second subject: ");
    scanf("%d", &m2);
    printf("Enter marks of third subject: ");
    scanf("%d", &m3);
    if (m1 >= 40 && m2 >= 40 && m3 >= 40) {
        avg = (m1 + m2 + m3) / 3.0;
        if (avg >= 60.0) {
            printf("Passed with First Division (Average >= 60)\\n");
        } else {
            printf("Passed (Average below 60)\\n");
        }
    } else {
        printf("Failed\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Dividing by 3.0 avoids integer truncation so an average like 59.67 is not mistakenly rounded down to 59.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Passed with avg >= 60',
        stdin: '70 65 55\n',
        expectedStdout: 'Passed with First Division (Average >= 60)',
        matchType: 'text_keywords',
        requiredKeywords: ['pass', '60'],
        forbiddenKeywords: ['below 60', 'fail'],
      },
      {
        label: 'Passed with avg < 60',
        stdin: '45 50 55\n',
        expectedStdout: 'Passed (Average below 60)',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['pass', 'below'],
        forbiddenKeywords: ['fail', 'first division'],
      },
      {
        label: 'Failed one subject despite high average',
        stdin: '95 95 30\n',
        expectedStdout: 'Failed',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['fail'],
        forbiddenKeywords: ['pass'],
        failureHint: 'Check all subjects >= 40 BEFORE checking average >= 60.',
      },
    ],
  },
  {
    id: '02_nested_if_06',
    number: 15,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q6',
    title: 'Age Category Classifier (Nested If)',
    originalStatement:
      "Input a person's age. If the person is 18 or above, check whether the person is 30 or above and display the appropriate category.",
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read age. If age >= 18, use a nested if to classify between "Adult (30 or above)" and "Young Adult (18 to 29)". Otherwise print "Minor (Below 18)".',
    inputFormat: 'A single integer age.',
    outputFormat: 'Print "Adult (30 or above)", "Young Adult (18 to 29)", or "Minor (Below 18)".',
    algorithm: [
      'Start and read integer age.',
      'Check if age >= 18.',
      'If true, nest a check: if age >= 30 print "Adult (30 or above)", else print "Young Adult (18 to 29)".',
      'If false, print "Minor (Below 18)".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input age', detail: 'Read integer age', shape: 'process' },
      { id: 'n3', label: 'Is age >= 18?', detail: 'Outer age check', shape: 'decision' },
      { id: 'n4', label: 'Is age >= 30?', detail: 'Nested adult sub-category check', shape: 'decision' },
      { id: 'n5', label: 'Print Category', detail: 'Adult / Young Adult / Minor', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '24',
    sampleOutput: 'Young Adult (18 to 29)',
    dryRun: [
      'Input read: age = 24.',
      'Outer check age >= 18: 24 >= 18 is true.',
      'Inner check age >= 30: 24 >= 30 is false -> print "Young Adult (18 to 29)".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int age;
    printf("Enter age: ");
    scanf("%d", &age);
    if (age >= 18) {
        if (age >= 30) {
            printf("Adult (30 or above)\\n");
        } else {
            printf("Young Adult (18 to 29)\\n");
        }
    } else {
        printf("Minor (Below 18)\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Only enters the 30+ check when the person is already confirmed to be 18 or older.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Young adult 24',
        stdin: '24\n',
        expectedStdout: 'Young Adult (18 to 29)',
        matchType: 'text_keywords',
        requiredKeywords: ['18'],
        forbiddenKeywords: ['minor', 'below 18', '30 or above'],
      },
      {
        label: 'Boundary 30',
        stdin: '30\n',
        expectedStdout: 'Adult (30 or above)',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['30'],
        forbiddenKeywords: ['minor', '18 to 29'],
      },
      {
        label: 'Minor 15',
        stdin: '15\n',
        expectedStdout: 'Minor (Below 18)',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['minor'],
        forbiddenKeywords: ['young adult', '30 or above'],
      },
    ],
  },
  {
    id: '02_nested_if_07',
    number: 16,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q7',
    title: 'If Positive, Check Even or Odd',
    originalStatement: 'Input a number. If it is positive, check whether it is even or odd.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'First verify if the number is strictly positive (n > 0). Inside that positive branch, use a nested if-else to check whether n is Even or Odd. If n <= 0, report that it is not positive.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print "Positive and Even", "Positive and Odd", or "Not positive".',
    algorithm: [
      'Start and read integer n.',
      'Check outer condition n > 0.',
      'If true, check inner condition n % 2 == 0: print "Positive and Even" if true, else "Positive and Odd".',
      'If outer condition is false, print "Not positive".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input n', detail: 'Read integer n', shape: 'process' },
      { id: 'n3', label: 'Is n > 0?', detail: 'Outer positivity check', shape: 'decision' },
      { id: 'n4', label: 'Is n % 2 == 0?', detail: 'Nested even/odd check when positive', shape: 'decision' },
      { id: 'n5', label: 'Print Result', detail: 'Positive & Even/Odd, or Not positive', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '12',
    sampleOutput: 'Positive and Even',
    dryRun: [
      'Input read: n = 12.',
      'Outer check n > 0: 12 > 0 is true.',
      'Inner check 12 % 2 == 0 is true -> print "Positive and Even".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n > 0) {
        if (n % 2 == 0) {
            printf("Positive and Even\\n");
        } else {
            printf("Positive and Odd\\n");
        }
    } else {
        printf("Not positive\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'The inner parity check runs strictly inside if (n > 0), ensuring non-positive inputs are rejected first.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Positive even',
        stdin: '12\n',
        expectedStdout: 'Positive and Even',
        matchType: 'text_keywords',
        requiredKeywords: ['even'],
        forbiddenKeywords: ['odd', 'not positive'],
      },
      {
        label: 'Positive odd',
        stdin: '9\n',
        expectedStdout: 'Positive and Odd',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['odd'],
        forbiddenKeywords: ['even', 'not positive'],
      },
      {
        label: 'Negative even should report not positive',
        stdin: '-4\n',
        expectedStdout: 'Not positive',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['not positive'],
        forbiddenKeywords: ['positive and even'],
        failureHint: 'Check if (n > 0) BEFORE checking n % 2 == 0.',
      },
    ],
  },
  {
    id: '02_nested_if_08',
    number: 17,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q8',
    title: 'Equality Relationship of Three Numbers',
    originalStatement:
      'Input three numbers and determine whether they are all equal, two are equal, or all are different.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Compare three integers a, b, and c and classify them into three distinct cases: all equal, exactly two equal, or all different.',
    inputFormat: 'Three integers a, b, and c.',
    outputFormat: 'Print "All equal", "Two are equal", or "All are different".',
    algorithm: [
      'Start and read integers a, b, and c.',
      'Check if a == b.',
      'If true, nest check if b == c -> "All equal", else "Two are equal".',
      'If false, nest check if a == c || b == c -> "Two are equal", else "All are different".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input a, b, c', detail: 'Read three integers', shape: 'process' },
      { id: 'n3', label: 'Is a == b?', detail: 'Outer equality check', shape: 'decision' },
      { id: 'n4', label: 'Check third number c', detail: 'Nested check for All equal / Two equal / Different', shape: 'decision' },
      { id: 'n5', label: 'Print Result', detail: 'All equal / Two are equal / All are different', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '10 20 10',
    sampleOutput: 'Two are equal',
    dryRun: [
      'Inputs read: a = 10, b = 20, c = 10.',
      'Check a == b: 10 == 20 is false.',
      'Nested check a == c || b == c: 10 == 10 is true -> print "Two are equal".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int a, b, c;
    printf("Enter first number: ");
    scanf("%d", &a);
    printf("Enter second number: ");
    scanf("%d", &b);
    printf("Enter third number: ");
    scanf("%d", &c);
    if (a == b) {
        if (b == c) {
            printf("All equal\\n");
        } else {
            printf("Two are equal\\n");
        }
    } else {
        if (a == c || b == c) {
            printf("Two are equal\\n");
        } else {
            printf("All are different\\n");
        }
    }
    return 0;
}`,
    solutionExplanation:
      'Checking a == b first partitions the cases so the inner checks only compare against c.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: 'Two equal (first and third)',
        stdin: '10 20 10\n',
        expectedStdout: 'Two are equal',
        matchType: 'text_keywords',
        requiredKeywords: ['two'],
        forbiddenKeywords: ['all equal', 'different'],
      },
      {
        label: 'All three equal',
        stdin: '5 5 5\n',
        expectedStdout: 'All equal',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['all equal'],
        forbiddenKeywords: ['two', 'different'],
      },
      {
        label: 'All different',
        stdin: '3 7 11\n',
        expectedStdout: 'All are different',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['different'],
        forbiddenKeywords: ['equal'],
      },
    ],
  },
  {
    id: '02_nested_if_09',
    number: 18,
    topicId: '02_nested_if',
    topicName: 'Nested If Statements',
    sourceRef: 'Topic 02 · Q9',
    title: 'Marks Tier Check (40+ and 60+)',
    originalStatement:
      "Input a student's marks. If marks are 40 or above, further check whether marks are 60 or above.",
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read marks. If marks >= 40, use a nested if to check if marks >= 60 (First Division) vs 40–59 (Pass). If marks < 40, display Fail.',
    inputFormat: 'A single integer marks.',
    outputFormat: 'Print "Passed with First Division (60 or above)", "Passed (40 to 59)", or "Failed (Below 40)".',
    algorithm: [
      'Start and read integer marks.',
      'Check outer condition marks >= 40.',
      'If true, nest a check for marks >= 60.',
      'If marks >= 60, print First Division; else print Passed (40 to 59).',
      'If outer condition is false, print Failed.',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input marks', detail: 'Read integer marks', shape: 'process' },
      { id: 'n3', label: 'Is marks >= 40?', detail: 'Outer pass threshold', shape: 'decision' },
      { id: 'n4', label: 'Is marks >= 60?', detail: 'Nested first-division check', shape: 'decision' },
      { id: 'n5', label: 'Display Result', detail: 'First Division / Passed / Failed', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '62',
    sampleOutput: 'Passed with First Division (60 or above)',
    dryRun: [
      'Input read: marks = 62.',
      'Outer check marks >= 40: 62 >= 40 is true.',
      'Inner check marks >= 60: 62 >= 60 is true -> print First Division.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int marks;
    printf("Enter marks: ");
    scanf("%d", &marks);
    if (marks >= 40) {
        if (marks >= 60) {
            printf("Passed with First Division (60 or above)\\n");
        } else {
            printf("Passed (40 to 59)\\n");
        }
    } else {
        printf("Failed (Below 40)\\n");
    }
    return 0;
}`,
    solutionExplanation:
      'Nested if classifies passing marks into two tiers (60+ vs 40–59) while routing < 40 straight to Failed.',
    requiredConstruct: 'nested_if',
    judgeCases: [
      {
        label: '60 or above',
        stdin: '62\n',
        expectedStdout: 'Passed with First Division (60 or above)',
        matchType: 'text_keywords',
        requiredKeywords: ['60'],
        forbiddenKeywords: ['fail', '40 to 59'],
      },
      {
        label: 'Between 40 and 59',
        stdin: '45\n',
        expectedStdout: 'Passed (40 to 59)',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['pass'],
        forbiddenKeywords: ['fail', '60 or above'],
      },
      {
        label: 'Below 40',
        stdin: '28\n',
        expectedStdout: 'Failed (Below 40)',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['fail'],
        forbiddenKeywords: ['pass'],
      },
    ],
  },

  // =========================================================
  // TOPIC 03: SWITCH CASE (8 questions)
  // =========================================================
  {
    id: '03_switch_case_01',
    number: 19,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q1',
    title: 'Day of the Week (Switch Case)',
    originalStatement: 'Input a number from 1 to 7 and display the corresponding day of the week.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer from 1 to 7 and print Monday through Sunday using switch-case. Print "Invalid day" for any other integer.',
    inputFormat: 'A single integer day (1 to 7).',
    outputFormat: 'Day name (Monday..Sunday) or "Invalid day".',
    algorithm: [
      'Start and read integer day.',
      'Pass day to switch (day).',
      'Map cases 1 through 7 to Monday through Sunday with break after each case.',
      'Add a default branch printing "Invalid day".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input day', detail: 'Read integer 1..7', shape: 'process' },
      { id: 'n3', label: 'switch (day)', detail: 'Match case 1..7 or default', shape: 'decision' },
      { id: 'n4', label: 'Print Day Name', detail: 'Print Monday..Sunday or Invalid day', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '3',
    sampleOutput: 'Wednesday',
    dryRun: [
      'Input read: day = 3.',
      'switch(3) jumps directly to case 3.',
      'Prints "Wednesday" and exits via break.',
    ],
    c17Solution: `#include <stdio.h>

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
    solutionExplanation:
      'Each case ends with break so execution stops after printing the matched weekday.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Mid-week day 3',
        stdin: '3\n',
        expectedStdout: 'Wednesday',
        matchType: 'text_keywords',
        requiredKeywords: ['wednesday'],
      },
      {
        label: 'Day 7',
        stdin: '7\n',
        expectedStdout: 'Sunday',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['sunday'],
      },
      {
        label: 'Invalid day 9',
        stdin: '9\n',
        expectedStdout: 'Invalid day',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['invalid'],
      },
    ],
  },
  {
    id: '03_switch_case_02',
    number: 20,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q2',
    title: 'Month Name from Number (Switch Case)',
    originalStatement: 'Input a number from 1 to 12 and display the corresponding month.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an integer from 1 to 12 and print the corresponding month name (January to December) using switch-case.',
    inputFormat: 'A single integer month (1 to 12).',
    outputFormat: 'Month name (January..December) or "Invalid month".',
    algorithm: [
      'Start and read integer month.',
      'Use switch (month) with cases 1 through 12.',
      'Print the corresponding month name and break.',
      'Handle out-of-range numbers in default with "Invalid month".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input month', detail: 'Read integer 1..12', shape: 'process' },
      { id: 'n3', label: 'switch (month)', detail: 'Branch across 12 cases or default', shape: 'decision' },
      { id: 'n4', label: 'Print Month', detail: 'Print month name or Invalid month', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '8',
    sampleOutput: 'August',
    dryRun: [
      'Input read: month = 8.',
      'switch(8) matches case 8.',
      'Prints "August" and breaks out of switch.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int month;
    printf("Enter month number: ");
    scanf("%d", &month);
    switch (month) {
        case 1:
            printf("January\\n");
            break;
        case 2:
            printf("February\\n");
            break;
        case 3:
            printf("March\\n");
            break;
        case 4:
            printf("April\\n");
            break;
        case 5:
            printf("May\\n");
            break;
        case 6:
            printf("June\\n");
            break;
        case 7:
            printf("July\\n");
            break;
        case 8:
            printf("August\\n");
            break;
        case 9:
            printf("September\\n");
            break;
        case 10:
            printf("October\\n");
            break;
        case 11:
            printf("November\\n");
            break;
        case 12:
            printf("December\\n");
            break;
        default:
            printf("Invalid month\\n");
            break;
    }
    return 0;
}`,
    solutionExplanation:
      'Maps integer values 1–12 cleanly to month names and guards invalid inputs with default.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Month 8',
        stdin: '8\n',
        expectedStdout: 'August',
        matchType: 'text_keywords',
        requiredKeywords: ['august'],
      },
      {
        label: 'Month 2',
        stdin: '2\n',
        expectedStdout: 'February',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['february'],
      },
      {
        label: 'Invalid month 15',
        stdin: '15\n',
        expectedStdout: 'Invalid month',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['invalid'],
      },
    ],
  },
  {
    id: '03_switch_case_03',
    number: 21,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q3',
    title: 'Simple Calculator Using Switch Case',
    originalStatement: 'Create a simple calculator for +, -, * and / using switch-case.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read two numbers and an arithmetic operator (+, -, *, /) and perform the matching operation using switch-case. Handle division by zero safely.',
    inputFormat: 'Two numbers a and b followed by operator character op (e.g. "12 4 /" or "12 / 4" — program reads a, op, b).',
    outputFormat: 'Computed result formatted to 2 decimal places, or division-by-zero / invalid operator message.',
    algorithm: [
      'Start and declare double a, b and char op.',
      'Read expression as a, op, b using scanf("%lf %c %lf", &a, &op, &b).',
      'Switch on op for +, -, *, /.',
      'Before dividing, verify b != 0; otherwise print "Cannot divide by zero".',
      'Print result and stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input a, op, b', detail: 'Read operands and operator', shape: 'process' },
      { id: 'n3', label: 'switch (op)', detail: 'Match +, -, *, or /', shape: 'decision' },
      { id: 'n4', label: 'Compute & Check Div-by-0', detail: 'Perform arithmetic safely', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '15 * 4',
    sampleOutput: 'Result = 60.00',
    dryRun: [
      'Inputs read: a = 15, op = \'*\', b = 4.',
      'switch(op) enters case \'*\'.',
      'Calculates 15 * 4 = 60.00 and prints "Result = 60.00".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    double a, b;
    char op;
    printf("Enter first number: ");
    scanf("%lf", &a);
    printf("Enter operator (+, -, *, /): ");
    scanf(" %c", &op);
    printf("Enter second number: ");
    scanf("%lf", &b);
    switch (op) {
        case '+':
            printf("Result = %.2f\\n", a + b);
            break;
        case '-':
            printf("Result = %.2f\\n", a - b);
            break;
        case '*':
            printf("Result = %.2f\\n", a * b);
            break;
        case '/':
            if (b == 0) {
                printf("Cannot divide by zero\\n");
            } else {
                printf("Result = %.2f\\n", a / b);
            }
            break;
        default:
            printf("Invalid operator\\n");
            break;
    }
    return 0;
}`,
    solutionExplanation:
      'The space before %c in scanf("%lf %c %lf") skips whitespace automatically. Case / checks b == 0 to avoid dividing by zero.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Multiplication',
        stdin: '15 * 4\n',
        expectedStdout: 'Result = 60.00',
        matchType: 'float_approx',
        expectedNumbers: [60],
        floatTolerance: 0.05,
      },
      {
        label: 'Division',
        stdin: '9 / 2\n',
        expectedStdout: 'Result = 4.50',
        isHidden: true,
        matchType: 'float_approx',
        expectedNumbers: [4.5],
        floatTolerance: 0.05,
      },
      {
        label: 'Division by zero guard',
        stdin: '10 / 0\n',
        expectedStdout: 'Cannot divide by zero',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['zero'],
        failureHint: 'Always check divisor == 0 before performing division.',
      },
    ],
  },
  {
    id: '03_switch_case_04',
    number: 22,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q4',
    title: 'Vowel or Consonant Using Switch Case',
    originalStatement: 'Input a character and determine whether it is a vowel or consonant.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read an alphabet character and use grouped switch cases (both lowercase a, e, i, o, u and uppercase A, E, I, O, U) to determine whether it is a Vowel or Consonant.',
    inputFormat: 'A single alphabet character ch.',
    outputFormat: 'Print "Vowel", "Consonant", or "Not an alphabet".',
    algorithm: [
      'Start and read character ch using scanf(" %c", &ch).',
      'Verify whether ch is an English letter (A–Z or a–z).',
      'If not a letter, print "Not an alphabet".',
      'Otherwise switch (ch) grouping a, e, i, o, u, A, E, I, O, U to print "Vowel" and default to print "Consonant".',
      'Stop.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input ch', detail: 'Read character ch', shape: 'process' },
      { id: 'n3', label: 'Is ch a letter?', detail: 'Verify A-Z or a-z', shape: 'decision' },
      { id: 'n4', label: 'switch (ch)', detail: 'Match vowel cases or default consonant', shape: 'decision' },
      { id: 'n5', label: 'Print Output', detail: 'Vowel / Consonant / Not an alphabet', shape: 'process' },
      { id: 'n6', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: 'E',
    sampleOutput: 'Vowel',
    dryRun: [
      'Input read: ch = \'E\'.',
      'ch is between \'A\' and \'Z\' -> valid letter.',
      'switch(\'E\') falls through grouped vowel case \'E\' -> prints "Vowel".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    char ch;
    printf("Enter a character: ");
    scanf(" %c", &ch);
    if (!((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z'))) {
        printf("Not an alphabet\\n");
        return 0;
    }
    switch (ch) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
        case 'A':
        case 'E':
        case 'I':
        case 'O':
        case 'U':
            printf("Vowel\\n");
            break;
        default:
            printf("Consonant\\n");
            break;
    }
    return 0;
}`,
    solutionExplanation:
      'Grouping multiple case labels together lets all 10 uppercase and lowercase vowels share a single printf("Vowel\\n"); statement.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Uppercase vowel',
        stdin: 'E\n',
        expectedStdout: 'Vowel',
        matchType: 'text_keywords',
        requiredKeywords: ['vowel'],
        forbiddenKeywords: ['consonant'],
      },
      {
        label: 'Lowercase consonant',
        stdin: 'k\n',
        expectedStdout: 'Consonant',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['consonant'],
        forbiddenKeywords: ['vowel'],
      },
      {
        label: 'Lowercase vowel',
        stdin: 'u\n',
        expectedStdout: 'Vowel',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['vowel'],
        forbiddenKeywords: ['consonant'],
      },
    ],
  },
  {
    id: '03_switch_case_05',
    number: 23,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q5',
    title: 'Traffic Signal Meaning',
    originalStatement: 'Input a character representing a traffic signal: R = Stop, Y = Wait, G = Go.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Read a character representing a traffic light color (R, Y, or G, accepting lowercase too) and display Stop, Wait, or Go using switch-case.',
    inputFormat: 'A single character signal (R, Y, or G).',
    outputFormat: 'Print "Stop", "Wait", "Go", or "Invalid signal".',
    algorithm: [
      'Start and read character signal.',
      'Switch on signal.',
      'Case \'R\' or \'r\': print "Stop".',
      'Case \'Y\' or \'y\': print "Wait".',
      'Case \'G\' or \'g\': print "Go".',
      'Default: print "Invalid signal".',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin execution', shape: 'start' },
      { id: 'n2', label: 'Input signal', detail: 'Read R, Y, or G', shape: 'process' },
      { id: 'n3', label: 'switch (signal)', detail: 'Match R/r, Y/y, G/g, or default', shape: 'decision' },
      { id: 'n4', label: 'Print Action', detail: 'Stop / Wait / Go / Invalid signal', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: 'Y',
    sampleOutput: 'Wait',
    dryRun: [
      'Input read: signal = \'Y\'.',
      'switch(\'Y\') matches case \'Y\'.',
      'Prints "Wait" and exits switch.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    char signal;
    printf("Enter traffic signal (R, Y, G): ");
    scanf(" %c", &signal);
    switch (signal) {
        case 'R':
        case 'r':
            printf("Stop\\n");
            break;
        case 'Y':
        case 'y':
            printf("Wait\\n");
            break;
        case 'G':
        case 'g':
            printf("Go\\n");
            break;
        default:
            printf("Invalid signal\\n");
            break;
    }
    return 0;
}`,
    solutionExplanation:
      'Supports both uppercase and lowercase characters by stacking cases cleanly without duplicate printf calls.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Yellow signal',
        stdin: 'Y\n',
        expectedStdout: 'Wait',
        matchType: 'text_keywords',
        requiredKeywords: ['wait'],
      },
      {
        label: 'Red signal lowercase',
        stdin: 'r\n',
        expectedStdout: 'Stop',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['stop'],
      },
      {
        label: 'Green signal',
        stdin: 'G\n',
        expectedStdout: 'Go',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['go'],
      },
      {
        label: 'Invalid signal',
        stdin: 'B\n',
        expectedStdout: 'Invalid signal',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['invalid'],
      },
    ],
  },
  {
    id: '03_switch_case_06',
    number: 24,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q6',
    title: 'Menu: Square, Cube, Even/Odd, Exit',
    originalStatement:
      'Create a menu-driven program with Find Square, Find Cube, Find Even/Odd and Exit.',
    difficulty: 'Easy',
    status: 'ready',
    problemExplanation:
      'Present a 4-option menu (1. Find Square, 2. Find Cube, 3. Find Even/Odd, 4. Exit). Read the menu choice and—for options 1 to 3—read an integer and perform the selected operation using switch-case.',
    inputFormat: 'Choice (1–4). If choice is 1, 2, or 3, followed by an integer n.',
    outputFormat: 'Result of the chosen operation, or "Exiting program".',
    algorithm: [
      'Start and read integer choice.',
      'Use switch (choice) for cases 1, 2, 3, and 4.',
      'For case 1..3, read integer n and display n*n, n*n*n, or Even/Odd.',
      'For case 4, print "Exiting program".',
      'For default, print "Invalid choice".',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Begin program', shape: 'start' },
      { id: 'n2', label: 'Input choice', detail: '1:Square 2:Cube 3:Even/Odd 4:Exit', shape: 'process' },
      { id: 'n3', label: 'switch (choice)', detail: 'Branch by menu option', shape: 'decision' },
      { id: 'n4', label: 'Execute Option', detail: 'Read n (for 1-3) and compute result', shape: 'process' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '2 4',
    sampleOutput: 'Cube = 64',
    dryRun: [
      'Read choice = 2.',
      'switch(2) enters case 2 (Find Cube).',
      'Read n = 4, compute 4 * 4 * 4 = 64, print "Cube = 64".',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int choice, n;
    printf("Enter choice: ");
    scanf("%d", &choice);
    switch (choice) {
        case 1:
            printf("Enter a number: ");
            scanf("%d", &n);
            printf("Square = %d\\n", n * n);
            break;
        case 2:
            printf("Enter a number: ");
            scanf("%d", &n);
            printf("Cube = %d\\n", n * n * n);
            break;
        case 3:
            printf("Enter a number: ");
            scanf("%d", &n);
            if (n % 2 == 0) {
                printf("Even\\n");
            } else {
                printf("Odd\\n");
            }
            break;
        case 4:
            printf("Exiting program\\n");
            break;
        default:
            printf("Invalid choice\\n");
            break;
    }
    return 0;
}`,
    solutionExplanation:
      'Switch dispatches directly to Square, Cube, Even/Odd, or Exit based on the user’s numeric menu choice.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Option 2 Cube',
        stdin: '2 4\n',
        expectedStdout: 'Cube = 64',
        matchType: 'number_exact',
        expectedNumbers: [64],
      },
      {
        label: 'Option 1 Square',
        stdin: '1 9\n',
        expectedStdout: 'Square = 81',
        isHidden: true,
        matchType: 'number_exact',
        expectedNumbers: [81],
      },
      {
        label: 'Option 3 Even/Odd',
        stdin: '3 11\n',
        expectedStdout: 'Odd',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['odd'],
        forbiddenKeywords: ['even'],
      },
      {
        label: 'Option 4 Exit',
        stdin: '4\n',
        expectedStdout: 'Exiting program',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['exit'],
      },
    ],
  },
  {
    id: '03_switch_case_07',
    number: 25,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q7',
    title: 'Student Result Menu (Switch Case)',
    originalStatement:
      'Create a simple student result menu: Enter Marks, Display Total, Display Average and Exit.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Support menu options: 1 = Enter Marks (3 subjects), 2 = Display Total, 3 = Display Average, 4 = Exit. A loop reads choices until Exit (4) is chosen so option 1 can store marks before options 2 or 3 display them.',
    inputFormat: 'Sequence of menu choices (1 to 4); when choice is 1, followed by 3 integer marks.',
    outputFormat: 'Confirmation, Total, Average (2 decimals), or Exit message.',
    algorithm: [
      'Start and initialize m1 = 0, m2 = 0, m3 = 0 and hasMarks = 0.',
      'Read menu choice in a loop until choice == 4.',
      'Use switch (choice): 1 reads 3 marks and sets hasMarks = 1; 2 prints total; 3 prints average; 4 prints exit message.',
      'Stop when Exit is selected.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'Initialize marks = 0', shape: 'start' },
      { id: 'n2', label: 'Read choice', detail: '1:Marks 2:Total 3:Average 4:Exit', shape: 'process' },
      { id: 'n3', label: 'switch (choice)', detail: 'Execute selected result option', shape: 'decision' },
      { id: 'n4', label: 'choice != 4?', detail: 'Repeat until Exit (4)', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Return 0', shape: 'end' },
    ],
    sampleInput: '1 70 80 90 2 3 4',
    sampleOutput: 'Marks recorded\nTotal = 240\nAverage = 80.00\nExiting result menu',
    dryRun: [
      'Choice 1: read 70, 80, 90 -> Marks recorded.',
      'Choice 2: Total = 70 + 80 + 90 = 240.',
      'Choice 3: Average = 240 / 3.0 = 80.00.',
      'Choice 4: print "Exiting result menu" and exit loop.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    int choice = 0;
    int m1 = 0, m2 = 0, m3 = 0;
    int hasMarks = 0;

    printf("Enter choice: ");
    while (scanf("%d", &choice) == 1) {
        switch (choice) {
            case 1:
                printf("Enter marks of first subject: ");
                scanf("%d", &m1);
                printf("Enter marks of second subject: ");
                scanf("%d", &m2);
                printf("Enter marks of third subject: ");
                scanf("%d", &m3);
                hasMarks = 1;
                printf("Marks recorded\\n");
                break;
            case 2:
                if (!hasMarks) {
                    printf("Please enter marks first\\n");
                } else {
                    printf("Total = %d\\n", m1 + m2 + m3);
                }
                break;
            case 3:
                if (!hasMarks) {
                    printf("Please enter marks first\\n");
                } else {
                    printf("Average = %.2f\\n", (m1 + m2 + m3) / 3.0);
                }
                break;
            case 4:
                printf("Exiting result menu\\n");
                return 0;
            default:
                printf("Invalid option\\n");
                break;
        }
        printf("Enter choice: ");
    }
    return 0;
}`,
    solutionExplanation:
      'Keeps state across menu selections so entering marks in option 1 lets option 2 and option 3 compute the total and average.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Enter marks, Total, Average, Exit',
        stdin: '1 70 80 90 2 3 4\n',
        expectedStdout: 'Marks recorded\nTotal = 240\nAverage = 80.00\nExiting result menu',
        matchType: 'number_sequence',
        expectedNumbers: [240, 80],
      },
      {
        label: 'Different marks Total & Average',
        stdin: '1 50 60 70 2 3 4\n',
        expectedStdout: 'Marks recorded\nTotal = 180\nAverage = 60.00\nExiting result menu',
        isHidden: true,
        matchType: 'number_sequence',
        expectedNumbers: [180, 60],
      },
    ],
  },
  {
    id: '03_switch_case_08',
    number: 26,
    topicId: '03_switch_case',
    topicName: 'Switch Case',
    sourceRef: 'Topic 03 · Q8',
    title: 'Simple ATM Menu with Withdrawal Validation',
    originalStatement:
      'Create a simple ATM menu: Check Balance, Deposit, Withdraw and Exit. Validate the withdrawal amount.',
    difficulty: 'Medium',
    status: 'ready',
    problemExplanation:
      'Implement an ATM starting with a balance of 1000.00. Support choices: 1 = Check Balance, 2 = Deposit amount, 3 = Withdraw amount (reject if amount <= 0 or amount > balance), and 4 = Exit.',
    inputFormat: 'Sequence of menu choices; option 2 or 3 is followed by a positive amount.',
    outputFormat: 'Updated balance or validation error message after each action.',
    algorithm: [
      'Start with balance = 1000.00.',
      'Loop reading menu choice.',
      'Switch on choice: 1 displays balance; 2 validates amount > 0 and adds to balance; 3 validates amount > 0 && amount <= balance and subtracts; 4 exits.',
      'Display clear error messages for invalid or insufficient-balance withdrawals.',
    ],
    flowchart: [
      { id: 'n1', label: 'Start', detail: 'balance = 1000.00', shape: 'start' },
      { id: 'n2', label: 'Read choice', detail: '1:Check 2:Deposit 3:Withdraw 4:Exit', shape: 'process' },
      { id: 'n3', label: 'switch (choice)', detail: 'Dispatch ATM action', shape: 'decision' },
      { id: 'n4', label: 'Validate Amount', detail: 'Reject amount <= 0 or > balance', shape: 'decision' },
      { id: 'n5', label: 'End', detail: 'Exit when choice == 4', shape: 'end' },
    ],
    sampleInput: '1 2 500 3 300 4',
    sampleOutput: 'Balance = 1000.00\nDeposited 500.00, Balance = 1500.00\nWithdrawn 300.00, Balance = 1200.00\nThank you for using ATM',
    dryRun: [
      'Initial balance = 1000.00.',
      'Choice 1 -> Balance = 1000.00.',
      'Choice 2 with 500 -> balance becomes 1500.00.',
      'Choice 3 with 300 (<= 1500.00) -> balance becomes 1200.00.',
      'Choice 4 -> exit.',
    ],
    c17Solution: `#include <stdio.h>

int main() {
    double balance = 1000.0;
    double amount;
    int choice;

    printf("Enter choice: ");
    while (scanf("%d", &choice) == 1) {
        switch (choice) {
            case 1:
                printf("Balance = %.2f\\n", balance);
                break;
            case 2:
                printf("Enter deposit amount: ");
                scanf("%lf", &amount);
                if (amount > 0) {
                    balance += amount;
                    printf("Deposited %.2f, Balance = %.2f\\n", amount, balance);
                } else {
                    printf("Invalid deposit amount\\n");
                }
                break;
            case 3:
                printf("Enter withdrawal amount: ");
                scanf("%lf", &amount);
                if (amount <= 0) {
                    printf("Invalid withdrawal amount\\n");
                } else if (amount > balance) {
                    printf("Insufficient balance\\n");
                } else {
                    balance -= amount;
                    printf("Withdrawn %.2f, Balance = %.2f\\n", amount, balance);
                }
                break;
            case 4:
                printf("Thank you for using ATM\\n");
                return 0;
            default:
                printf("Invalid choice\\n");
                break;
        }
        printf("Enter choice: ");
    }
    return 0;
}`,
    solutionExplanation:
      'Validates both non-positive amounts and insufficient funds before deducting from the account balance.',
    requiredConstruct: 'switch',
    judgeCases: [
      {
        label: 'Check, Deposit, Withdraw, Exit',
        stdin: '1 2 500 3 300 4\n',
        expectedStdout:
          'Balance = 1000.00\nDeposited 500.00, Balance = 1500.00\nWithdrawn 300.00, Balance = 1200.00\nThank you for using ATM',
        matchType: 'number_sequence',
        expectedNumbers: [1000, 500, 1500, 300, 1200],
      },
      {
        label: 'Insufficient balance rejection',
        stdin: '3 2000 1 4\n',
        expectedStdout: 'Insufficient balance\nBalance = 1000.00\nThank you for using ATM',
        isHidden: true,
        matchType: 'text_keywords',
        requiredKeywords: ['insufficient', '1000'],
        failureHint: 'Withdrawals greater than current balance must be rejected without changing balance.',
      },
    ],
  },
];
