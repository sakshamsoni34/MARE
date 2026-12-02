import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({
    action: body?.action || '',
    folder: body?.folderName || 'unknown',
    details: body?.details || '',
    timestamp: new Date().toISOString(),
  });
}
