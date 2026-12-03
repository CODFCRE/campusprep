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

export const DEFAULT_CPP_STARTER_CODE = `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}
`;

export const DEFAULT_C_STARTER_CODE = DEFAULT_CPP_STARTER_CODE;

export const ACTIVE_PROGRAMMING_LANGUAGE: SupportedProgrammingLanguage = 'cpp';

/**
 * Extensible language registry.
 * Currently Campus Prep supports C++ (C++17) only.
 */
export const PROGRAMMING_LANGUAGES: Record<SupportedProgrammingLanguage, LanguageMetadata> = {
  cpp: {
    id: 'cpp',
    label: 'C++',
    standardLabel: 'C++17',
    compilerLabel: 'C++17 (GCC 14.1)',
    compilerOptions: '-std=c++17',
    fileName: 'main.cpp',
    judgeLanguageId: 105,
    enabled: true,
    defaultStarterCode: DEFAULT_CPP_STARTER_CODE,
  },
};

export function getActiveLanguageConfig(
  lang: SupportedProgrammingLanguage = ACTIVE_PROGRAMMING_LANGUAGE
): LanguageMetadata {
  return PROGRAMMING_LANGUAGES[lang] || PROGRAMMING_LANGUAGES.cpp;
}
