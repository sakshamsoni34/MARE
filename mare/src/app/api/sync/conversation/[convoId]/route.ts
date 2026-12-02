import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ convoId: string }> }
) {
  const { convoId } = await context.params;
  return NextResponse.json({
    status: 'success',
    message: `Conversation '${convoId}' deleted.`,
  });
}
