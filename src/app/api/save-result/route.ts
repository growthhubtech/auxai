import { NextRequest, NextResponse } from 'next/server';
import { upsertUserRecord } from '@/services/firestoreService';
import { Recommendation } from '@/types/index';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, email, phone, recommendations } = (body ?? {}) as Record<string, unknown>;

  if (typeof name !== 'string' || !name.trim()) {
    return NextResponse.json({ error: 'name is required' }, { status: 400 });
  }
  if (typeof email !== 'string' || !email.trim()) {
    return NextResponse.json({ error: 'email is required' }, { status: 400 });
  }
  if (typeof phone !== 'string' || !phone.trim()) {
    return NextResponse.json({ error: 'phone is required' }, { status: 400 });
  }
  if (
    !Array.isArray(recommendations) ||
    recommendations.length !== 3 ||
    !recommendations.every(
      (r) =>
        typeof r === 'object' &&
        r !== null &&
        typeof (r as Record<string, unknown>).career === 'string' &&
        typeof (r as Record<string, unknown>).likelihood === 'number'
    )
  ) {
    return NextResponse.json(
      { error: 'recommendations must be an array of 3 objects with career and likelihood' },
      { status: 400 }
    );
  }

  try {
    await upsertUserRecord({
      name,
      email,
      phone,
      recommendations: recommendations as Recommendation[],
      usageCounter: 0,
    });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
