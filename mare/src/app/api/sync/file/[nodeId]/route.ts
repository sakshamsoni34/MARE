import { NextRequest, NextResponse } from 'next/server';

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ nodeId: string }> }
) {
  const { nodeId } = await context.params;
  return NextResponse.json({
    status: 'success',
    message: `Node '${nodeId}' removed.`,
  });
}
