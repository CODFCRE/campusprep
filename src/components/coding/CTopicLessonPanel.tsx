import React, { useState } from 'react';
import { CTopicGuide } from '../../types';
import { BookOpen, AlertCircle, Check, Copy, Code2, Lightbulb } from 'lucide-react';

interface CTopicLessonPanelProps {
  guide: CTopicGuide;
  onTryExampleInPlayground?: (code: string, sampleInput?: string) => void;
}

export const CTopicLessonPanel: React.FC<CTopicLessonPanelProps> = ({
  guide,
  onTryExampleInPlayground,
}) => {
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const [copiedSyntax, setCopiedSyntax] = useState(false);
  const [copiedExample, setCopiedExample] = useState(false);

  const activeExample = guide.examples[activeExampleIdx] ?? guide.examples[0];

  const handleCopySyntax = () => {
    navigator.clipboard.writeText(guide.syntax);
    setCopiedSyntax(true);
    setTimeout(() => setCopiedSyntax(false), 1800);
  };

  const handleCopyExample = () => {
    if (!activeExample) return;
    navigator.clipboard.writeText(activeExample.code);
    setCopiedExample(true);
    setTimeout(() => setCopiedExample(false), 1800);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400">
            {guide.group} · Concept Guide
          </div>
          <h2 className="text-xl font-bold text-[#0F294A] dark:text-white tracking-tight">
            {String(guide.order).padStart(2, '0')}. {guide.title}
          </h2>
        </div>
        <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
          Standard: C17
        </div>
      </div>

      {/* Concept Explanation + Syntax */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#0F294A] dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
              <span>What It Is</span>
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {guide.conceptExplanation}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
              When to Use It
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {guide.whenUsed.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-sky-400 mt-0.5 tabular-nums">
                    {idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#0F294A] dark:text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
              <span>How C Evaluates It</span>
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              {guide.howItWorks.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-slate-400 select-none">•</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Syntax & Common Mistakes */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0F294A] dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#1D4ED8] dark:text-sky-400" />
                <span>C17 Syntax Pattern</span>
              </h3>
              <button
                type="button"
                onClick={handleCopySyntax}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer whitespace-nowrap"
              >
                {copiedSyntax ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Syntax</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-[#0B1120] text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
              <code>{guide.syntax}</code>
            </pre>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Common Beginner Mistakes</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-amber-950/90 dark:text-amber-100/90">
              {guide.commonMistakes.map((mistake, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="font-bold select-none">·</span>
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Worked Examples */}
      {guide.examples.length > 0 && activeExample && (
        <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[#0F294A] dark:text-white">
              Worked C17 Examples
            </h3>
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
              {guide.examples.map((ex, idx) => (
                <button
                  key={ex.title}
                  type="button"
                  onClick={() => setActiveExampleIdx(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    idx === activeExampleIdx
                      ? 'bg-white dark:bg-slate-900 text-[#0F294A] dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Example {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {activeExample.title}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyExample}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F294A] dark:hover:text-white cursor-pointer"
                  >
                    {copiedExample ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  {onTryExampleInPlayground && (
                    <button
                      type="button"
                      onClick={() =>
                        onTryExampleInPlayground(activeExample.code, activeExample.sampleInput)
                      }
                      className="text-xs font-semibold text-[#1D4ED8] dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Run in C++17 Playground →
                    </button>
                  )}
                </div>
              </div>
              <pre className="p-4 rounded-xl bg-[#0B1120] text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
                <code>{activeExample.code}</code>
              </pre>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {activeExample.sampleInput !== undefined && (
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <div className="text-[11px] font-semibold text-slate-500">Sample Input</div>
                  <pre className="font-mono text-xs text-slate-900 dark:text-slate-100 whitespace-pre-wrap">
                    {activeExample.sampleInput || '(none)'}
                  </pre>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="text-[11px] font-semibold text-slate-500">Sample Output</div>
                <pre className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-pre-wrap">
                  {activeExample.sampleOutput}
                </pre>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100 dark:border-slate-800 space-y-1">
                <div className="text-[11px] font-semibold text-[#0F294A] dark:text-sky-300">
                  How This Works
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeExample.explanation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
