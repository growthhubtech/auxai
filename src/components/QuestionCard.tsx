'use client';

import { useState } from 'react';

interface QuestionCardProps {
  question: string;
  options: string[];
  index: number;
  total: number;
  onAnswer: (answer: string) => void;
  onBack?: () => void;
  loading?: boolean;
}

const LABELS = ['a', 'b', 'c', 'd'];

export default function QuestionCard({ question, options, index, total, onAnswer, onBack, loading }: QuestionCardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const isLast = index === total - 1;

  function handleNext() {
    if (!selected) { setError(true); return; }
    onAnswer(selected);
  }

  return (
    <div className="flex flex-col items-center w-full">
      {/* Progress */}
      <div className="w-full flex items-center gap-3 mb-8">
        <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-pink-500 to-violet-500 transition-all duration-500"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
        <span className="text-xs text-indigo-300 shrink-0">{index + 1} / {total}</span>
      </div>

      {/* Question box */}
      <div className="relative w-full rounded-3xl p-px bg-gradient-to-br from-pink-500 via-violet-500 to-yellow-400 mb-6">
        {/* ? badge */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg">
          <span className="text-sm font-black text-indigo-900">?</span>
        </div>
        <div className="rounded-3xl bg-indigo-950 px-6 pt-10 pb-6 text-center">
          <p className="text-white text-lg font-medium leading-snug">{question}</p>
        </div>
      </div>

      {/* Options */}
      <div className="w-full flex flex-col gap-3">
        {options.map((opt, i) => {
          const isSelected = selected === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => { setSelected(opt); setError(false); }}
              className={[
                'w-full flex items-center gap-4 rounded-full px-4 py-3 text-left transition-all',
                isSelected
                  ? 'bg-gradient-to-r from-green-400/20 to-green-500/10 border border-green-400 text-white'
                  : 'bg-white/5 border border-white/10 text-white hover:bg-white/10',
              ].join(' ')}
            >
              <span className={[
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0',
                isSelected ? 'bg-green-400 text-indigo-950' : 'bg-white/10 text-white',
              ].join(' ')}>
                {LABELS[i]}
              </span>
              <span className="font-semibold text-sm">{opt}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="mt-3 text-xs text-pink-400">Please select an option to continue.</p>}

      {/* Nav */}
      <div className="w-full flex gap-3 mt-8">
        {index > 0 && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={handleNext}
          disabled={loading}
          className="ml-auto rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center gap-2"
        >
          {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
          {isLast ? 'Submit' : 'Next →'}
        </button>
      </div>
    </div>
  );
}
