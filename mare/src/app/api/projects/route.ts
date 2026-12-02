import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({
    status: 'success',
    message: `Project '${body?.name || 'default'}' initialized.`,
    name: body?.name || 'default',
  });
}
