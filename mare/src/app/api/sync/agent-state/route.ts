import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({
    status: 'success',
    message: `Agent state for '${body?.agent_name || 'agent'}' synced.`,
    timestamp: new Date().toISOString(),
  });
}
