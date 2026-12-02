import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({
    status: 'success',
    message: `Workflow for project '${body?.project_name || 'default'}' synced.`,
    timestamp: new Date().toISOString(),
  });
}
