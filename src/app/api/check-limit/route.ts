import { NextRequest, NextResponse } from 'next/server';
import { getUserRecord } from '@/services/firestoreService';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { email, phone } = (body ?? {}) as Record<string, unknown>;

  if (typeof email !== 'string' || !email.trim()) {
    return NextResponse.json({ error: 'email is required' }, { status: 400 });
  }
  if (typeof phone !== 'string' || !phone.trim()) {
    return NextResponse.json({ error: 'phone is required' }, { status: 400 });
  }

  try {
    const record = await getUserRecord(email, phone);

    if (record && record.usageCounter >= 5) {
      return NextResponse.json({ redirect: process.env.WHATSAPP_URL }, { status: 200 });
    }

    return NextResponse.json({ allowed: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
