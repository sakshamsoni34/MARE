import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  return NextResponse.json({
    status: 'success',
    message: `Project '${name}' deleted.`,
  });
}
