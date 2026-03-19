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

const SEX_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export default function IntakeForm({ onSubmit, loading, error }: IntakeFormProps) {
  const [fields, setFields] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    sex: '',
    currentCareer: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => { const next = { ...prev }; delete next[name]; return next; });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const profile = { ...fields, age: Number(fields.age) };
    const result = validateProfile(profile);
    if (!result.valid) {
      setFieldErrors(result.errors);
      return;
    }
    setFieldErrors({});
    onSubmit(profile as ProfileInput);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {error && <ErrorBanner message={error} />}

      <Field label="Name" error={fieldErrors.name}>
        <input
          type="text"
          name="name"
          value={fields.name}
          onChange={handleChange}
          className={inputClass(!!fieldErrors.name)}
          placeholder="Your full name"
        />
      </Field>

      <Field label="Age" error={fieldErrors.age}>
        <input
          type="number"
          name="age"
          value={fields.age}
          onChange={handleChange}
          className={inputClass(!!fieldErrors.age)}
          placeholder="Your age"
          min={1}
        />
      </Field>

      <Field label="Email" error={fieldErrors.email}>
        <input
          type="email"
          name="email"
          value={fields.email}
          onChange={handleChange}
          className={inputClass(!!fieldErrors.email)}
          placeholder="you@example.com"
        />
      </Field>

      <Field label="Phone" error={fieldErrors.phone}>
        <input
          type="tel"
          name="phone"
          value={fields.phone}
          onChange={handleChange}
          className={inputClass(!!fieldErrors.phone)}
          placeholder="Digits only, at least 7"
        />
      </Field>

      <Field label="Sex" error={fieldErrors.sex}>
        <select
          name="sex"
          value={fields.sex}
          onChange={handleChange}
          className={inputClass(!!fieldErrors.sex)}
        >
          <option value="">Select…</option>
          {SEX_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </Field>

      <Field label="Current Career" error={fieldErrors.currentCareer}>
        <input
          type="text"
          name="currentCareer"
          value={fields.currentCareer}
          onChange={handleChange}
          className={inputClass(!!fieldErrors.currentCareer)}
          placeholder="e.g. Software Engineer"
        />
      </Field>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {loading ? 'Submitting…' : 'Get My Career Guidance'}
      </button>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return [
    'w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-400 focus:ring-red-400'
      : 'border-gray-300 focus:ring-blue-400',
  ].join(' ');
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
