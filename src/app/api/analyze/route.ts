import { NextRequest, NextResponse } from 'next/server';
import { analyzeResponses } from '@/services/analysisEngine';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { profile, qaPairs, ragEnabled } = (body ?? {}) as Record<string, unknown>;

  if (
    typeof profile !== 'object' ||
    profile === null ||
    typeof (profile as Record<string, unknown>).name !== 'string' ||
    typeof (profile as Record<string, unknown>).age !== 'number' ||
    typeof (profile as Record<string, unknown>).sex !== 'string' ||
    typeof (profile as Record<string, unknown>).career !== 'string'
  ) {
    return NextResponse.json(
      { error: 'profile must be an object with name, age, sex, and career' },
      { status: 400 }
    );
  }

  if (!Array.isArray(qaPairs)) {
    return NextResponse.json({ error: 'qaPairs must be an array' }, { status: 400 });
  }

  const p = profile as { name: string; age: number; sex: string; career: string };

  try {
    const recommendations = await analyzeResponses(
      { name: p.name, age: p.age, sex: p.sex, currentCareer: p.career, email: '', phone: '' },
      qaPairs as { question: string; answer: string }[],
      ragEnabled === true
    );
    return NextResponse.json({ recommendations }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
