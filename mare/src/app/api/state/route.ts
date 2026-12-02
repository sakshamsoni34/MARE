import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    state: {
      projects: [],
      activeProject: '',
      fileSystem: [],
      pastConversations: [],
      workflowNodes: [],
      workflowEdges: [],
      agentScripts: {
        'Researcher Agent': '',
      },
    },
  });
}
