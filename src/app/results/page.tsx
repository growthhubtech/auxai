'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/context/SessionContext';

export default function ResultsPage() {
  const router = useRouter();
  const { state, reset } = useSession();

  useEffect(() => {
    if (state.recommendations.length === 0) router.push('/');
  }, [state.recommendations.length, router]);

  if (state.recommendations.length === 0) return null;

  const sorted = [...state.recommendations].sort((a, b) => b.likelihood - a.likelihood);

  const gradients = [
    'from-pink-500 to-violet-500',
    'from-violet-500 to-indigo-500',
    'from-indigo-500 to-cyan-500',
  ];

  return (
    <main className="min-h-screen bg-indigo-950 flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🎉</div>
          <h1 className="text-3xl font-extrabold text-white">Your Results, {state.profile.name}</h1>
          <p className="mt-2 text-indigo-300 text-sm">Here are your top tech paths based on your answers.</p>
        </div>

        <div className="flex flex-col gap-4">
          {sorted.map((rec, i) => (
            <div key={rec.career} className={`rounded-2xl p-px bg-gradient-to-r ${gradients[i]}`}>
              <div className="rounded-2xl bg-indigo-950 px-5 py-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-white">{rec.career}</span>
                  <span className={`text-sm font-bold bg-gradient-to-r ${gradients[i]} bg-clip-text text-transparent`}>
                    {rec.likelihood}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${gradients[i]} transition-all duration-700`}
                    style={{ width: `${rec.likelihood}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => { reset(); router.push('/'); }}
          className="mt-10 w-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-3 text-white font-semibold hover:opacity-90 transition-opacity"
        >
          Start Over
        </button>
      </div>
    </main>
  );
}
