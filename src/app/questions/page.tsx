'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/context/SessionContext';
import QuestionCard from '@/components/QuestionCard';

export default function QuestionsPage() {
  const router = useRouter();
  const { state, setAnswer, setCurrentIndex, setRecommendations } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (state.questions.length === 0) router.push('/');
  }, [state.questions.length, router]);

  if (state.questions.length === 0) return null;

  const currentIndex = state.currentQuestionIndex;
  const current = state.questions[currentIndex];

  async function handleAnswer(answer: string) {
    setAnswer(currentIndex, answer);
    const isLast = currentIndex === state.questions.length - 1;

    if (!isLast) {
      setCurrentIndex(currentIndex + 1);
      return;
    }

    setLoading(true);
    const updatedAnswers = [...state.answers];
    updatedAnswers[currentIndex] = answer;

    const qaPairs = state.questions.map((q, i) => ({
      question: q.question,
      answer: updatedAnswers[i] ?? '',
    }));

    const { profile } = state;

    try {
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: { name: profile.name, age: profile.age, sex: profile.sex, career: profile.currentCareer },
          qaPairs,
        }),
      });
      const analyzeData = await analyzeRes.json();

      if (!analyzeRes.ok) {
        setError(analyzeData.error ?? 'Analysis failed.');
        setLoading(false);
        return;
      }

      setRecommendations(analyzeData.recommendations);

      await fetch('/api/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name, email: profile.email, phone: profile.phone,
          recommendations: analyzeData.recommendations,
        }),
      });

      router.push('/results');
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-indigo-950 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {error && (
          <div className="mb-4 rounded-xl bg-pink-500/10 border border-pink-500/30 px-4 py-3 text-sm text-pink-300">
            {error}
            <button onClick={() => setError(null)} className="ml-2 underline">Dismiss</button>
          </div>
        )}
        <QuestionCard
          key={currentIndex}
          question={current.question}
          options={current.options}
          index={currentIndex}
          total={state.questions.length}
          onAnswer={handleAnswer}
          onBack={currentIndex > 0 ? () => setCurrentIndex(currentIndex - 1) : undefined}
          loading={loading}
        />
      </div>
    </main>
  );
}
