'use client';

import { useState } from 'react';
import type { ProfileInput } from '@/types';
import { validateProfile } from '@/utils/validation';
import ErrorBanner from './ErrorBanner';

interface IntakeFormProps {
  onSubmit: (profile: ProfileInput) => void;
  loading?: boolean;
  error?: string;
}

const SEX_OPTIONS = ['Male', 'Female'];

export default function IntakeForm({ onSubmit, loading, error }: IntakeFormProps) {
  const [fields, setFields] = useState({ name: '', age: '', email: '', phone: '', sex: '', currentCareer: '' });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const profile = { ...fields, age: Number(fields.age) };
    const result = validateProfile(profile);
    if (!result.valid) { setFieldErrors(result.errors); return; }
    setFieldErrors({});
    onSubmit(profile as ProfileInput);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && <ErrorBanner message={error} />}

      <Field label="Full Name" error={fieldErrors.name}>
        <input type="text" name="name" value={fields.name} onChange={handleChange}
          className={inputClass(!!fieldErrors.name)} placeholder="Your full name" />
      </Field>

      <Field label="Age" error={fieldErrors.age}>
        <input type="number" name="age" value={fields.age} onChange={handleChange}
          className={inputClass(!!fieldErrors.age)} placeholder="Your age" min={1} />
      </Field>

      <Field label="Email" error={fieldErrors.email}>
        <input type="email" name="email" value={fields.email} onChange={handleChange}
          className={inputClass(!!fieldErrors.email)} placeholder="you@example.com" />
      </Field>

      <Field label="Phone" error={fieldErrors.phone}>
        <input type="tel" name="phone" value={fields.phone} onChange={handleChange}
          className={inputClass(!!fieldErrors.phone)} placeholder="Digits only, at least 7" />
      </Field>

      <Field label="Sex" error={fieldErrors.sex}>
        <select name="sex" value={fields.sex} onChange={handleChange} className={inputClass(!!fieldErrors.sex)}>
          <option value="">Select…</option>
          {SEX_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      </Field>

      <Field label="Current Career" error={fieldErrors.currentCareer}>
        <input type="text" name="currentCareer" value={fields.currentCareer} onChange={handleChange}
          className={inputClass(!!fieldErrors.currentCareer)} placeholder="e.g. Teacher, Nurse, Accountant" />
      </Field>

      <button type="submit" disabled={loading}
        className="w-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-3 text-white font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2 mt-2">
        {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
        {loading ? 'Generating your quiz…' : 'Start My Quiz →'}
      </button>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return [
    'w-full rounded-xl border bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 transition-colors',
    hasError ? 'border-pink-500 focus:ring-pink-500' : 'border-white/10 focus:ring-violet-500',
  ].join(' ');
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-indigo-300 uppercase tracking-wide">{label}</label>
      {children}
      {error && <p className="text-xs text-pink-400">{error}</p>}
    </div>
  );
}
