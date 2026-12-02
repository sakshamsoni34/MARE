import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const code = String(body?.code || '');

  if (!code.trim()) {
    return NextResponse.json({
      status: 'error',
      stdout: '',
      stderr: 'No code provided to execute.',
      returncode: 1,
      duration_ms: 0,
    });
  }

  return NextResponse.json({
    status: 'error',
    stdout: '',
    stderr:
      'Python AST Sandbox execution is unavailable in Vercel serverless mode without a Python FastAPI backend (set NEXT_PUBLIC_API_URL to enable remote sandbox execution).',
    returncode: 1,
    duration_ms: 0,
  });
}
