'use client';

import { useState } from 'react';

interface QuestionCardProps {
  question: string;
  index: number;
  total: number;
  answer: string;
  onAnswer: (answer: string) => void;
  onBack?: () => void;
}

export default function QuestionCard({
  question,
  index,
  total,
  answer,
  onAnswer,
  onBack,
}: QuestionCardProps) {
  const [localAnswer, setLocalAnswer] = useState(answer);
  const [answerError, setAnswerError] = useState('');
  const isLast = index === total - 1;

  function handleNext() {
    if (!localAnswer.trim()) {
      setAnswerError('Please provide an answer before continuing.');
      return;
    }
    setAnswerError('');
    onAnswer(localAnswer);
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setLocalAnswer(e.target.value);
    if (answerError) setAnswerError('');
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm font-medium text-gray-500">
        Question {index + 1} of {total}
      </p>

      <p className="text-lg font-semibold text-gray-800">{question}</p>

      <div className="flex flex-col gap-1">
        <textarea
          value={localAnswer}
          onChange={handleChange}
          rows={4}
          placeholder="Type your answer here…"
          className={[
            'w-full rounded-md border px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2',
            answerError
              ? 'border-red-400 focus:ring-red-400'
              : 'border-gray-300 focus:ring-blue-400',
          ].join(' ')}
        />
        {answerError && <p className="text-xs text-red-600">{answerError}</p>}
      </div>

      <div className="flex gap-3">
        {index > 0 && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400"
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={handleNext}
          className="ml-auto rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {isLast ? 'Submit' : 'Next'}
        </button>
      </div>
    </div>
  );
}
