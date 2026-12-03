import type { CJudgeCase, CRequiredConstruct } from '../types';

/**
 * Strips C line comments, block comments, and string/char literals so static
 * construct checks inspect real control flow rather than comments or printf text.
 */
export function stripCCommentsAndStrings(source: string): string {
  let out = '';
  let i = 0;
  const n = source.length;

  while (i < n) {
    const ch = source[i];
    const next = i + 1 < n ? source[i + 1] : '';

    // Line comment
    if (ch === '/' && next === '/') {
      i += 2;
      while (i < n && source[i] !== '\n') i++;
      out += ' ';
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      i += 2;
      while (i < n && !(source[i] === '*' && source[i + 1] === '/')) i++;
      i += 2;
      out += ' ';
      continue;
    }

    // Double-quoted string literal
    if (ch === '"') {
      i++;
      while (i < n) {
        if (source[i] === '\\') {
          i += 2;
          continue;
        }
        if (source[i] === '"') {
          i++;
          break;
        }
        i++;
      }
      out += ' "" ';
      continue;
    }

    // Single-quoted char literal
    if (ch === "'") {
      i++;
      while (i < n) {
        if (source[i] === '\\') {
          i += 2;
          continue;
        }
        if (source[i] === "'") {
          i++;
          break;
        }
        i++;
      }
      out += " '' ";
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

export interface ConstructCheckResult {
  passed: boolean;
  reason?: string;
  suggestion?: string;
}

function findDefinedFunctionNamesAndBodies(stripped: string): Array<{ name: string; body: string }> {
  const results: Array<{ name: string; body: string }> = [];
  const controlKeywords = new Set(['if', 'else', 'for', 'while', 'switch', 'do', 'return', 'sizeof']);
  const sigRegex = /\b([A-Za-z_][A-Za-z0-9_]*)\s*\([^;{}()]*\)\s*\{/g;
  let match: RegExpExecArray | null;

  while ((match = sigRegex.exec(stripped)) !== null) {
    const fnName = match[1];
    if (controlKeywords.has(fnName)) continue;

    // Walk balanced braces starting at the opening '{'
    const openBraceIdx = match.index + match[0].length - 1;
    let depth = 0;
    let endIdx = openBraceIdx;
    for (let j = openBraceIdx; j < stripped.length; j++) {
      if (stripped[j] === '{') depth++;
      else if (stripped[j] === '}') {
        depth--;
        if (depth === 0) {
          endIdx = j;
          break;
        }
      }
    }
    if (endIdx > openBraceIdx) {
      results.push({
        name: fnName,
        body: stripped.slice(openBraceIdx + 1, endIdx),
      });
    }
  }

  return results;
}

export function checkRequiredConstruct(
  sourceCode: string,
  requiredConstruct?: CRequiredConstruct
): ConstructCheckResult {
  if (!requiredConstruct) {
    return { passed: true };
  }

  const stripped = stripCCommentsAndStrings(sourceCode);

  switch (requiredConstruct) {
    case 'if_else': {
      if (!/\bif\s*\(/.test(stripped)) {
        return {
          passed: false,
          reason: 'This practice set requires an if / if-else conditional statement.',
          suggestion: 'Use an if (...) { ... } else { ... } branch to make the decision.',
        };
      }
      return { passed: true };
    }

    case 'nested_if': {
      const ifMatches = stripped.match(/\bif\s*\(/g) ?? [];
      if (ifMatches.length < 2) {
        return {
          passed: false,
          reason: 'This topic practices nested if or else-if ladder branching.',
          suggestion: 'Structure your logic using nested if statements or an if / else-if / else ladder.',
        };
      }
      return { passed: true };
    }

    case 'switch': {
      if (!/\bswitch\s*\(/.test(stripped)) {
        return {
          passed: false,
          reason: 'This Switch Case question requires a switch (...) statement.',
          suggestion: 'Replace chained if-else checks with a switch (...) { case ...: ... break; } block.',
        };
      }
      return { passed: true };
    }

    case 'for': {
      if (!/\bfor\s*\(/.test(stripped)) {
        return {
          passed: false,
          reason: 'This For Loop question requires a for (...) loop.',
          suggestion: 'Implement the repetition using a for (init; condition; update) loop.',
        };
      }
      return { passed: true };
    }

    case 'while': {
      const whileCount = (stripped.match(/\bwhile\s*\(/g) ?? []).length;
      const doCount = (stripped.match(/\bdo\b/g) ?? []).length;
      if (whileCount <= doCount) {
        return {
          passed: false,
          reason: 'This While Loop question requires a standard entry-controlled while (...) loop.',
          suggestion: 'Use a while (condition) { ... } loop rather than a for or do-while loop.',
        };
      }
      return { passed: true };
    }

    case 'do_while': {
      if (!/\bdo\b[\s\S]*\bwhile\s*\(/.test(stripped)) {
        return {
          passed: false,
          reason: 'This Do-While Loop question requires an exit-controlled do { ... } while (...); loop.',
          suggestion: 'Wrap the loop body in do { ... } while (condition); so the condition is checked after execution.',
        };
      }
      return { passed: true };
    }

    case 'nested_loops': {
      const loopMatches = stripped.match(/\b(for|while|do)\b/g) ?? [];
      if (loopMatches.length < 2) {
        return {
          passed: false,
          reason: 'This Nested Loops question requires an outer loop and an inner loop.',
          suggestion: 'Use nested loops (e.g., an outer for/while loop for rows and an inner loop for columns).',
        };
      }
      return { passed: true };
    }

    case 'function': {
      const fns = findDefinedFunctionNamesAndBodies(stripped);
      const helperFns = fns.filter((fn) => fn.name !== 'main');
      if (helperFns.length === 0) {
        return {
          passed: false,
          reason: 'This Functions question requires defining and calling at least one user-defined function besides main().',
          suggestion: 'Extract the core computation into a separate user-defined C function and call it from main().',
        };
      }
      return { passed: true };
    }

    case 'recursion': {
      const fns = findDefinedFunctionNamesAndBodies(stripped);
      const helperFns = fns.filter((fn) => fn.name !== 'main');
      const hasRecursiveHelper = helperFns.some((fn) => {
        const selfCallRegex = new RegExp(`\\b${fn.name}\\s*\\(`);
        return selfCallRegex.test(fn.body);
      });
      if (!hasRecursiveHelper) {
        return {
          passed: false,
          reason: 'This Recursion question requires a function that calls itself recursively with a base case.',
          suggestion: 'Define a helper function with an explicit base case and a recursive self-call instead of solving iteratively inside main().',
        };
      }
      return { passed: true };
    }
  }
}

export function normalizeRawOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

/**
 * Strips common beginner prompt prefixes (e.g. "Enter a number: ", "Input n: ")
 * so student C programs that include friendly prompts still pass automated tests.
 */
export function stripInteractivePrompts(text: string): string {
  let cleaned = text.replace(/\r\n/g, '\n');
  const promptRegex = /(?:^|\n)\s*(?:please\s+)?(?:enter|input|give|choose|select)\b[^:\n]{0,80}:\s*/gi;
  let prev: string;
  do {
    prev = cleaned;
    cleaned = cleaned.replace(promptRegex, (match) => (match.startsWith('\n') ? '\n' : ''));
  } while (cleaned !== prev);
  return normalizeRawOutput(cleaned);
}

function extractNumbers(text: string): number[] {
  const matches = text.match(/-?\d+(?:\.\d+)?/g);
  if (!matches) return [];
  return matches.map((m) => Number(m)).filter((n) => Number.isFinite(n));
}

function normalizeTextForKeywords(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function containsKeyword(haystack: string, keyword: string): boolean {
  const kw = keyword.toLowerCase().trim();
  if (!kw) return true;
  if (/^[a-z0-9_]+$/i.test(kw)) {
    const regex = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    return regex.test(haystack);
  }
  return haystack.includes(kw);
}

export function evaluateJudgeCaseOutput(
  rawActualStdout: string,
  judgeCase: CJudgeCase
): { passed: boolean; normalizedActual: string; normalizedExpected: string } {
  const normalizedActual = normalizeRawOutput(rawActualStdout);
  const normalizedExpected = normalizeRawOutput(judgeCase.expectedStdout);
  const cleanedActual = stripInteractivePrompts(rawActualStdout);

  const matchType = judgeCase.matchType;

  if (matchType === 'text_keywords') {
    const searchable = normalizeTextForKeywords(cleanedActual);
    const req = judgeCase.requiredKeywords ?? [];
    const forb = judgeCase.forbiddenKeywords ?? [];

    const hasAllRequired =
      req.length === 0 || req.every((kw) => containsKeyword(searchable, kw));
    const hasForbidden = forb.some((kw) => containsKeyword(searchable, kw));

    return {
      passed: hasAllRequired && !hasForbidden,
      normalizedActual,
      normalizedExpected,
    };
  }

  if (matchType === 'number_exact') {
    const expectedNums = judgeCase.expectedNumbers ?? extractNumbers(normalizedExpected);
    const actualNums = extractNumbers(cleanedActual);
    if (expectedNums.length === 0) {
      return {
        passed: cleanedActual === normalizedExpected || normalizedActual === normalizedExpected,
        normalizedActual,
        normalizedExpected,
      };
    }

    if (expectedNums.length === 1) {
      const target = expectedNums[0];
      const lastActual = actualNums[actualNums.length - 1];
      const passed =
        actualNums.length > 0 &&
        (Math.abs(lastActual - target) <= 1e-6 ||
          actualNums.some((val) => Math.abs(val - target) <= 1e-6));
      return { passed, normalizedActual, normalizedExpected };
    }

    const passed =
      actualNums.length >= expectedNums.length &&
      expectedNums.every((val, idx) => Math.abs(actualNums[actualNums.length - expectedNums.length + idx] - val) <= 1e-6);
    return { passed, normalizedActual, normalizedExpected };
  }

  if (matchType === 'float_approx') {
    const tol = judgeCase.floatTolerance ?? 0.05;
    const expectedNums = judgeCase.expectedNumbers ?? extractNumbers(normalizedExpected);
    const actualNums = extractNumbers(cleanedActual);
    if (expectedNums.length === 0 || actualNums.length === 0) {
      return { passed: false, normalizedActual, normalizedExpected };
    }

    if (expectedNums.length === 1) {
      const target = expectedNums[0];
      const lastActual = actualNums[actualNums.length - 1];
      const passed =
        Math.abs(lastActual - target) <= tol ||
        actualNums.some((val) => Math.abs(val - target) <= tol);
      return { passed, normalizedActual, normalizedExpected };
    }

    const sliceStart = Math.max(0, actualNums.length - expectedNums.length);
    const candidate = actualNums.slice(sliceStart);
    const passed =
      candidate.length === expectedNums.length &&
      expectedNums.every((val, idx) => Math.abs(candidate[idx] - val) <= tol);
    return { passed, normalizedActual, normalizedExpected };
  }

  if (matchType === 'number_sequence') {
    const tol = judgeCase.floatTolerance ?? 0.05;
    const expectedNums = judgeCase.expectedNumbers ?? extractNumbers(normalizedExpected);
    const actualNums = extractNumbers(cleanedActual);
    if (expectedNums.length === 0) {
      return {
        passed: cleanedActual === normalizedExpected || normalizedActual === normalizedExpected,
        normalizedActual,
        normalizedExpected,
      };
    }

    const sliceStart = Math.max(0, actualNums.length - expectedNums.length);
    const candidate = actualNums.slice(sliceStart);
    const passed =
      actualNums.length >= expectedNums.length &&
      expectedNums.every((val, idx) => Math.abs(candidate[idx] - val) <= tol);
    return { passed, normalizedActual, normalizedExpected };
  }

  if (matchType === 'pattern_lines') {
    const actualLines = cleanedActual
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map((l) => l.trimEnd())
      .filter((l) => l.length > 0);
    const expectedLines = normalizedExpected
      .replace(/\r\n/g, '\n')
      .split('\n')
      .map((l) => l.trimEnd())
      .filter((l) => l.length > 0);

    const exactMatch =
      actualLines.length === expectedLines.length &&
      expectedLines.every((line, idx) => actualLines[idx] === line);

    if (exactMatch) {
      return { passed: true, normalizedActual, normalizedExpected };
    }

    // Fallback: tolerate trailing/leading spaces per line ONLY if token sequence per line matches
    const tokenLinesMatch =
      actualLines.length === expectedLines.length &&
      expectedLines.every(
        (line, idx) =>
          line.replace(/\s+/g, ' ').trim() === actualLines[idx].replace(/\s+/g, ' ').trim()
      );
    return { passed: tokenLinesMatch, normalizedActual, normalizedExpected };
  }

  return {
    passed: cleanedActual === normalizedExpected || normalizedActual === normalizedExpected,
    normalizedActual,
    normalizedExpected,
  };
}
