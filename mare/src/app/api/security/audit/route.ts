import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'active',
    threat_counters: {
      total_threats_blocked: 0,
    },
    total_events_logged: 0,
  });
}
