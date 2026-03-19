'use client';

import Link from 'next/link';

const skills = [
  { icon: '🤖', title: 'AI & Machine Learning', desc: 'Build intelligent systems' },
  { icon: '🌐', title: 'Web Development', desc: 'Create modern web apps' },
  { icon: '☁️', title: 'Cloud & DevOps', desc: 'Scale infrastructure' },
  { icon: '📊', title: 'Data Analytics', desc: 'Turn data into insight' },
  { icon: '🔐', title: 'Cybersecurity', desc: 'Protect digital assets' },
  { icon: '📱', title: 'Mobile Development', desc: 'Ship iOS & Android apps' },
];

const steps = [
  { num: '01', title: 'Tell us about yourself', desc: 'Quick profile — takes 30 seconds.' },
  { num: '02', title: 'Answer 10 simple questions', desc: 'No stress, no jargon.' },
  { num: '03', title: 'Get your personalized path', desc: 'AI picks the best tech skills for you.' },
];

const reasons = [
  { title: 'Tech jobs pay more', desc: 'Average tech salaries are 2–3× higher than most fields.' },
  { title: 'Remote-first culture', desc: 'Work from anywhere — most tech roles are fully remote.' },
  { title: 'Always in demand', desc: 'Tech skills are needed in every industry, everywhere.' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-800 to-violet-700 px-6 py-28 text-white text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative mx-auto max-w-3xl">
          <span className="inline-block mb-4 rounded-full bg-white/10 px-4 py-1 text-sm font-medium tracking-wide backdrop-blur">
            AI-Powered Career Guidance
          </span>
          <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">
            Discover Your <span className="text-violet-300">Tech Career</span> Path
          </h1>
          <p className="mt-5 text-lg text-indigo-200 max-w-xl mx-auto">
            Answer 10 quick questions. Get a personalized roadmap to the tech skills that fit you best.
          </p>
          <Link
            href="/form"
            className="mt-8 inline-block rounded-full bg-violet-400 px-8 py-3.5 text-base font-semibold text-indigo-950 shadow-lg hover:bg-violet-300 transition-colors"
          >
            Take the Free Quiz →
          </Link>
        </div>
      </section>

      {/* Why switch to tech */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">Why Switch to Tech?</h2>
          <p className="mt-3 text-gray-500">The numbers speak for themselves.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 text-left">
                <h3 className="font-semibold text-lg text-indigo-700">{r.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* In-demand skills */}
      <section className="px-6 py-20 bg-indigo-950 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold">Most In-Demand Tech Skills</h2>
          <p className="mt-3 text-indigo-300">Pick one. The market is waiting.</p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.title} className="flex items-start gap-4 rounded-2xl bg-white/5 border border-white/10 p-5 text-left hover:bg-white/10 transition-colors">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-sm text-indigo-300 mt-0.5">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motivation */}
      <section className="px-6 py-24 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold leading-snug">
            Starting a New Career Isn't Easy,<br />But You Don't Have to Do It Alone
          </h2>
          <p className="mt-4 text-violet-200 text-base">
            Our AI analyzes your background, interests, and goals — then points you to the exact tech skill that gives you the best shot at success.
          </p>
        </div>
      </section>

      {/* Take the quiz CTA */}
      <section className="px-6 py-20 bg-white text-center">
        <div className="mx-auto max-w-2xl">
          <span className="text-4xl">🎯</span>
          <h2 className="mt-4 text-3xl font-bold">Take the Career Quiz</h2>
          <p className="mt-3 text-gray-500">Find your perfect tech path in under 5 minutes.</p>
          <Link
            href="/form"
            className="mt-8 inline-block rounded-full bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
          >
            Start Now — It's Free
          </Link>
        </div>
      </section>

      {/* Roadmap */}
      <section className="px-6 py-20 bg-gray-50">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold">Your Roadmap to Success</h2>
          <p className="mt-3 text-gray-500">Three steps. That's all it takes.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="relative rounded-2xl bg-white border border-gray-100 shadow-sm p-6 text-left">
                <span className="text-5xl font-black text-indigo-100 select-none">{s.num}</span>
                <h3 className="mt-2 font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the quiz helps */}
      <section className="px-6 py-20 bg-indigo-950 text-white">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">How This Quiz Will Help You</h2>
            <p className="mt-3 text-indigo-300">No generic advice. Just what's right for you.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { icon: '🧠', title: 'Personalized to you', desc: 'We factor in your age, background, and current career.' },
              { icon: '⚡', title: 'Fast & stress-free', desc: 'Simple questions, no tech knowledge required.' },
              { icon: '🎓', title: 'Actionable results', desc: 'You get specific courses and skills, not vague suggestions.' },
              { icon: '🔄', title: 'Retake anytime', desc: 'Your situation changes — so can your path.' },
            ].map((item) => (
              <div key={item.title} className="flex gap-4 rounded-2xl bg-white/5 border border-white/10 p-6">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm text-indigo-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/form"
              className="inline-block rounded-full bg-violet-400 px-8 py-3.5 text-base font-semibold text-indigo-950 hover:bg-violet-300 transition-colors"
            >
              Find My Tech Path →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-500 text-center py-6 text-sm">
        © {new Date().getFullYear()} AuxAI. All rights reserved.
      </footer>
    </main>
  );
}
