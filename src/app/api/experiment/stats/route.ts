import { NextResponse } from 'next/server';
import { getExperimentHealth } from '@/lib/analytics/metrics';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (!id) return NextResponse.json({ error: 'Missing experiment ID' }, { status: 400 });

  const health = await getExperimentHealth(id);
  return NextResponse.json(health);
}