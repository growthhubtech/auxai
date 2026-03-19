'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/context/SessionContext';
import IntakeForm from '@/components/IntakeForm';
import type { ProfileInput, QuizQuestion } from '@/types';

export default function FormPage() {
  const router = useRouter();
  const { setProfile, setQuestions } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(profile: ProfileInput) {
    setProfile(profile);
    setLoading(true);
    setError(null);

    try {
      const limitRes = await fetch('/api/check-limit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: profile.email, phone: profile.phone }),
      });
      const limitData = await limitRes.json();

      if (limitData.redirect) {
        window.open(limitData.redirect, '_blank');
        setLoading(false);
        return;
      }

      if (limitData.allowed) {
        const qRes = await fetch('/api/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: profile.name, age: profile.age, sex: profile.sex, career: profile.currentCareer }),
        });
        const qData = await qRes.json();
        if (!qRes.ok) {
          setError(qData.error ?? 'Failed to generate questions.');
          setLoading(false);
          return;
        }
        setQuestions(qData.questions as QuizQuestion[]);
        router.push('/questions');
      }
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-indigo-950 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-white">Let's get started</h1>
          <p className="mt-2 text-indigo-300 text-sm">Tell us about yourself so we can personalize your quiz.</p>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur">
          <IntakeForm onSubmit={handleSubmit} loading={loading} error={error ?? undefined} />
        </div>
      </div>
    </main>
  );
}
