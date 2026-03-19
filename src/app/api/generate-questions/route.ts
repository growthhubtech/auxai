import { NextRequest, NextResponse } from 'next/server';
import { generateQuestions } from '@/services/questionEngine';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, age, sex, career } = (body ?? {}) as Record<string, unknown>;

  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'name is required' }, { status: 400 });
  }
  if (typeof age !== 'number' || !Number.isFinite(age)) {
    return NextResponse.json({ error: 'age must be a number' }, { status: 400 });
  }
  if (typeof sex !== 'string' || !sex.trim()) {
    return NextResponse.json({ error: 'sex is required' }, { status: 400 });
  }
  if (typeof career !== 'string' || !career.trim()) {
    return NextResponse.json({ error: 'career is required' }, { status: 400 });
  }

  try {
    const questions = await generateQuestions({
      name,
      age,
      sex,
      currentCareer: career,
      email: '',
      phone: '',
    });
    return NextResponse.json({ questions }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
