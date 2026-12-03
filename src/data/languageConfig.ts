import { SupportedProgrammingLanguage } from '../types';

export interface LanguageMetadata {
  id: SupportedProgrammingLanguage;
  label: string;
  standardLabel: string;
  compilerLabel: string;
  compilerOptions: string;
  fileName: string;
  judgeLanguageId: number;
  enabled: boolean;
  defaultStarterCode: string;
}

export const DEFAULT_C_STARTER_CODE = `#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}
`;

export const ACTIVE_PROGRAMMING_LANGUAGE: SupportedProgrammingLanguage = 'c';

/**
 * Extensible language registry.
 * Currently Campus Prep Programming Practice supports C (C17) only.
 */
export const PROGRAMMING_LANGUAGES: Record<SupportedProgrammingLanguage, LanguageMetadata> = {
  c: {
    id: 'c',
    label: 'C',
    standardLabel: 'C17',
    compilerLabel: 'C17 (GCC 14.1)',
    compilerOptions: '-std=c17 -lm',
    fileName: 'main.c',
    judgeLanguageId: 103,
    enabled: true,
    defaultStarterCode: DEFAULT_C_STARTER_CODE,
  },
};

export function getActiveLanguageConfig(
  lang: SupportedProgrammingLanguage = ACTIVE_PROGRAMMING_LANGUAGE
): LanguageMetadata {
  return PROGRAMMING_LANGUAGES[lang] || PROGRAMMING_LANGUAGES.c;
}
