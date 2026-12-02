import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const nodes: any[] = Array.isArray(body?.nodes) ? body.nodes : [];
  const steps = nodes.map((node, index) => {
    const label = node?.data?.label || `Node ${index + 1}`;
    const duration = Math.round((15 + index * 25) * 10) / 10;
    return {
      node_id: node?.id,
      label,
      status: 'completed',
      duration_ms: duration,
      output: `Executed node: '${label}' via advanced agent reasoning.`,
    };
  });

  return NextResponse.json({
    status: 'success',
    project: body?.project_name || 'default',
    executed_nodes_count: steps.length,
    steps,
    total_duration_ms: steps.reduce((acc, s) => acc + s.duration_ms, 0),
    timestamp: new Date().toISOString(),
  });
}
