import { stripCCommentsAndStrings } from './cEvaluator.ts';

export interface FriendlyCompileDiagnostic {
  lineNumber: number | null;
  columnNumber: number | null;
  summary: string;
  suggestion: string;
  rawDetails: string;
}

/**
 * Checks whether a C or C++17 source file reads from standard input (stdin)
 * outside comments and string literals.
 */
export function doesProgramRequireInput(sourceCode: string): boolean {
  if (!sourceCode.trim()) return false;
  const stripped = stripCCommentsAndStrings(sourceCode);

  if (/\b(?:scanf|scanf_s|vscanf|getchar|gets)\s*\(/.test(stripped)) {
    return true;
  }
  if (/\b(?:fgets|getc)\s*\([^)]*\bstdin\b/.test(stripped)) {
    return true;
  }
  if (/\b(?:std\s*::\s*)?cin\s*(?:>>|\.\s*get(?:line)?\s*\()/.test(stripped)) {
    return true;
  }
  if (/\b(?:std\s*::\s*)?getline\s*\(\s*(?:std\s*::\s*)?cin\b/.test(stripped)) {
    return true;
  }
  return false;
}

/**
 * Converts raw GCC C++17 compiler diagnostics into a beginner-friendly message,
 * relevant line number, and short actionable suggestion while preserving raw details.
 */
export function parseCompilationError(compileOutput: string): FriendlyCompileDiagnostic {
  const rawDetails = (compileOutput || '').trim();
  if (!rawDetails) {
    return {
      lineNumber: null,
      columnNumber: null,
      summary: 'Your program could not be compiled.',
      suggestion: 'Check your syntax, semicolons, braces, and header includes.',
      rawDetails: '',
    };
  }

  const lines = rawDetails.split(/\r?\n/);
  let lineNumber: number | null = null;
  let columnNumber: number | null = null;
  let rawMessage = '';

  for (const line of lines) {
    const withCol = line.match(/:(\d+):(\d+):\s*(?:fatal\s+)?error:\s*(.+)$/i);
    if (withCol) {
      lineNumber = Number(withCol[1]);
      columnNumber = Number(withCol[2]);
      rawMessage = withCol[3].trim();
      break;
    }
    const lineOnly = line.match(/:(\d+):\s*(?:fatal\s+)?error:\s*(.+)$/i);
    if (lineOnly) {
      lineNumber = Number(lineOnly[1]);
      rawMessage = lineOnly[2].trim();
      break;
    }
  }

  if (!rawMessage) {
    const genericError = lines.find((l) => /\berror:/i.test(l));
    rawMessage = genericError
      ? genericError.replace(/^.*?\berror:\s*/i, '').trim()
      : lines[0].trim();
  }

  const lower = rawMessage.toLowerCase();
  const linePrefix = lineNumber ? `Line ${lineNumber}: ` : '';

  if (lower.includes("expected ';'") || lower.includes('expected `;`')) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Missing semicolon (;).`,
      suggestion: 'Add a semicolon (;) at the end of this statement or the line right above it.',
      rawDetails,
    };
  }

  const undeclaredMatch = rawMessage.match(/['‘`]([^'’`]+)['’`]\s+(?:was not declared|undeclared)/i);
  if (undeclaredMatch) {
    const ident = undeclaredMatch[1];
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}'${ident}' is used before it was declared.`,
      suggestion: `Declare '${ident}' with a type (for example: int ${ident};) or check for a spelling typo or missing #include.`,
      rawDetails,
    };
  }

  if (
    lower.includes("expected '}'") ||
    lower.includes('at end of input') ||
    lower.includes('expected declaration or statement at end of input')
  ) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Missing closing curly brace (}) or incomplete block.`,
      suggestion: 'Make sure every opening { has a matching closing }.',
      rawDetails,
    };
  }

  if (lower.includes("expected ')'")) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Missing closing parenthesis ).`,
      suggestion: 'Check your parentheses ( ) in the expression, condition, or function call.',
      rawDetails,
    };
  }

  if (lower.includes('no such file or directory')) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Header file not found.`,
      suggestion: 'Check your #include spelling (for example: #include <stdio.h> or #include <iostream>).',
      rawDetails,
    };
  }

  if (lower.includes('missing terminating "')) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Unclosed text quote (").`,
      suggestion: 'Add the missing closing double quote " at the end of the text string.',
      rawDetails,
    };
  }

  if (lower.includes('too few arguments') || lower.includes('too many arguments')) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Incorrect number of arguments passed to a function.`,
      suggestion: 'Pass the exact number of arguments expected by the function.',
      rawDetails,
    };
  }

  if (
    lower.includes('invalid operands') ||
    lower.includes('cannot convert') ||
    lower.includes('invalid conversion') ||
    lower.includes('no match for')
  ) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Data type mismatch in expression or function call.`,
      suggestion: 'Make sure variables, operators, and scanf/printf format specifiers match their types.',
      rawDetails,
    };
  }

  if (lower.includes('stray')) {
    return {
      lineNumber,
      columnNumber,
      summary: `${linePrefix}Unexpected character in code.`,
      suggestion: 'Remove any stray symbols or smart quotes and retype standard ASCII punctuation.',
      rawDetails,
    };
  }

  return {
    lineNumber,
    columnNumber,
    summary: `${linePrefix}${rawMessage}`,
    suggestion: 'Check syntax, variable declarations, semicolons, and braces around this line.',
    rawDetails,
  };
}
