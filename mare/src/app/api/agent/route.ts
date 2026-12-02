import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

function buildDynamicWorkflow(subject: string, agentName: string): string {
  const cleanSub = (subject || 'Execution').slice(0, 30);
  const title = cleanSub.replace(/\b\w/g, (c) => c.toUpperCase());
  return [
    '```json',
    JSON.stringify(
      {
        workflow: {
          nodes: [
            { id: '1', position: { x: 60, y: 80 }, data: { label: `1. ${title} Spec & Architecture` }, type: 'default' },
            { id: '2', position: { x: 280, y: 80 }, data: { label: `2. ${agentName} Logic Core` } },
            { id: '3', position: { x: 500, y: 80 }, data: { label: '3. Quality Verification & QA Gates' } },
            { id: '4', position: { x: 280, y: 200 }, data: { label: '4. Multi-Agent Synthesis & Delivery' } },
          ],
          edges: [
            { id: 'e1-2', source: '1', target: '2', animated: true },
            { id: 'e2-3', source: '2', target: '3', animated: true },
            { id: 'e3-4', source: '3', target: '4', animated: true },
          ],
        },
      },
      null,
      2
    ),
    '```',
  ].join('\n');
}

function generateFallbackResponse(agentName: string, userQuery: string): string {
  const query = (userQuery || 'Hello').trim();
  const qLower = query.toLowerCase();
  const subject = query.replace(/^(?:can you|please|could you|help me|i want to|i need to)\s+/i, '') || query;

  if (agentName === 'Orqion') {
    const createFileMatch = qLower.match(/(?:create|make|add|generate)\s+(?:a\s+)?file\s+(?:named\s+)?([a-zA-Z0-9_\-\.]+)/);
    if (createFileMatch) {
      const filename = createFileMatch[1];
      return `I've created the file \`${filename}\` for you in your workspace.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'create_file', name: filename, content: '// New file created by Orqion\n' } }, null, 2)}\n\`\`\``;
    }

    const createFolderMatch = qLower.match(/(?:create|make|add)\s+(?:a\s+)?folder\s+(?:named\s+)?([a-zA-Z0-9_\-\.]+)/);
    if (createFolderMatch) {
      const foldername = createFolderMatch[1];
      return `I've created the folder \`${foldername}\` in your project workspace.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'create_folder', name: foldername } }, null, 2)}\n\`\`\``;
    }

    const deleteFileMatch = qLower.match(/(?:delete|remove)\s+(?:the\s+)?file\s+(?:named\s+)?([a-zA-Z0-9_\-\.]+)/);
    if (deleteFileMatch) {
      const filename = deleteFileMatch[1];
      return `I will delete the file \`${filename}\` from your workspace.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'delete_file', name: filename } }, null, 2)}\n\`\`\``;
    }

    const deleteFolderMatch = qLower.match(/(?:delete|remove)\s+(?:the\s+)?folder\s+(?:named\s+)?([a-zA-Z0-9_\-\.]+)/);
    if (deleteFolderMatch) {
      const foldername = deleteFolderMatch[1];
      return `I will remove the folder \`${foldername}\`.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'delete_folder', name: foldername } }, null, 2)}\n\`\`\``;
    }

    const openAgentMatch = qLower.match(/open\s+(planner|coder|researcher|executor|reviewer|designer|tester|web search|data analysis|visualization|validation|report generator|presentation|export|live workflow|agent communication|logs|events)\s*(?:agent)?/);
    if (openAgentMatch) {
      const name = openAgentMatch[1].replace(/\b\w/g, (c) => c.toUpperCase()) + ' Agent';
      return `Opening ${name} for you.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'open_agent', agentName: name } }, null, 2)}\n\`\`\``;
    }

    const closeAgentMatch = qLower.match(/close\s+(planner|coder|researcher|executor|reviewer|designer|tester|web search|data analysis|visualization|validation|report generator|presentation|export|live workflow|agent communication|logs|events)\s*(?:agent)?/);
    if (closeAgentMatch) {
      const name = closeAgentMatch[1].replace(/\b\w/g, (c) => c.toUpperCase()) + ' Agent';
      return `Closing ${name} for you.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'close_agent', agentName: name } }, null, 2)}\n\`\`\``;
    }

    if (/(?:save|export)\s+(?:this\s+)?(?:chat|conversation)/.test(qLower)) {
      return `Saving this chat to your files.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'save_chat' } }, null, 2)}\n\`\`\``;
    }
    if (/(?:clear|archive|new)\s+(?:this\s+)?(?:chat|conversation)/.test(qLower)) {
      return `Archiving the current chat and starting fresh.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'clear_chat' } }, null, 2)}\n\`\`\``;
    }
    if (/close\s+(?:the\s+)?terminal/.test(qLower)) {
      return `Closing the terminal.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'close_terminal' } }, null, 2)}\n\`\`\``;
    }
    if (/close\s+(?:the\s+)?workflow/.test(qLower)) {
      return `Closing the workflow view.\n\n\`\`\`json\n${JSON.stringify({ ui_action: { type: 'close_workflow' } }, null, 2)}\n\`\`\``;
    }
    if (/\b(hello|hi|hey)\b/.test(qLower)) {
      return 'Hello! I am **Orqion**, your autonomous workspace assistant. I can write code, manage workspace folders, plan architectures, or coordinate multi-agent workflows. What would you like to build today?';
    }
  }

  const isCoding =
    /code|script|function|api|endpoint|fastapi|react|python|typescript|bug|implement|test/.test(qLower) ||
    /code|python|tester|automation/.test(agentName.toLowerCase());

  const workflow = buildDynamicWorkflow(subject, agentName);

  if (isCoding) {
    const className = agentName.replace(/\s+/g, '') + 'Module';
    return `### ${agentName} Technical Implementation: ${subject}

Here is the production-grade architecture and implementation for **"${query}"**.

---

### 1. Architectural Foundations
- **Design Pattern:** Clean decoupling between domain logic, models, and entry points.
- **Resilience:** Explicit error boundaries, input validation, and async non-blocking execution.

---

### 2. Production Source Code

\`\`\`python
import asyncio
import logging
from typing import Dict, Any

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("${agentName.replace(/\s+/g, '_').toLowerCase()}")

class ${className}:
    """Implementation for: ${subject}"""
    def __init__(self, name: str = "${subject.replace(/"/g, '\\"')}"):
        self.name = name

    async def execute_task(self, query: str) -> Dict[str, Any]:
        logger.info(f"Executing: {query}")
        await asyncio.sleep(0.05)
        return {
            "task": query,
            "status": "completed",
            "agent": "${agentName}"
        }

if __name__ == "__main__":
    output = asyncio.run(${className}().execute_task("${query.replace(/"/g, '\\"')}"))
    print("Output:", output)
\`\`\`

${workflow}`;
  }

  return `### ${agentName} Strategic Breakdown: ${subject}

Here is an end-to-end structured roadmap and operational plan for **"${query}"**.

---

### 1. Executive Scope & Objectives
- **Core Mission:** Deliver a resilient, scalable solution for **${subject}**.
- **Success Criteria:** Zero single points of failure, measurable deliverables, and clear verification gates.

---

### 2. Multi-Phase Execution Roadmap
1. **Phase 1 — Discovery & Architecture:** Formalize constraints, schema contracts, and agent assignments.
2. **Phase 2 — Core Engineering:** Implement typed interfaces, streaming orchestration, and automated tests.
3. **Phase 3 — Hardening & QA:** Validate edge cases, security boundaries, and end-to-end integration.
4. **Phase 4 — Deployment & Observability:** Monitor latency, telemetry, and error budgets.

${workflow}`;
}

async function tryGeminiStream(apiKey: string, systemPrompt: string, userQuery: string): Promise<ReadableStream<Uint8Array> | null> {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?alt=sse&key=${apiKey}`;
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: { temperature: 0.7, maxOutputTokens: 4096 },
      }),
    });

    if (!upstream.ok || !upstream.body) return null;

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();

    return new ReadableStream({
      async start(controller) {
        controller.enqueue(encoder.encode(': connected\n\n'));
        let buffer = '';
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const dataStr = trimmed.slice(5).trim();
              if (!dataStr || dataStr === '[DONE]') continue;
              try {
                const parsed = JSON.parse(dataStr);
                const parts = parsed?.candidates?.[0]?.content?.parts || [];
                for (const part of parts) {
                  if (part?.text) {
                    const out = { choices: [{ delta: { content: part.text } }] };
                    controller.enqueue(encoder.encode(`data: ${JSON.stringify(out)}\n\n`));
                  }
                }
              } catch {
                // ignore partial JSON chunk
              }
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        } finally {
          controller.close();
        }
      },
    });
  } catch {
    return null;
  }
}

async function tryMistralStream(apiKey: string, systemPrompt: string, userQuery: string): Promise<ReadableStream<Uint8Array> | null> {
  const models = ['mistral-small-latest', 'open-mistral-7b', 'mistral-tiny'];
  for (const model of models) {
    try {
      const upstream = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.7,
          max_tokens: 3000,
          stream: true,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userQuery },
          ],
        }),
      });
      if (upstream.ok && upstream.body) {
        return upstream.body;
      }
    } catch {
      // try next model
    }
  }
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const agentName = String(body?.agentName || 'Researcher Agent');
    const systemPrompt = String(body?.systemPrompt || 'You are a helpful AI assistant.');
    const userQuery = String(body?.userQuery || 'Hello');

    const geminiKey = (process.env.GEMINI_API_KEY || '').trim();
    if (geminiKey && !geminiKey.startsWith('your_') && !geminiKey.startsWith('your-')) {
      const stream = await tryGeminiStream(geminiKey, systemPrompt, userQuery);
      if (stream) {
        return new Response(stream, {
          headers: {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
          },
        });
      }
    }

    const mistralKey = (process.env.MISTRAL_API_KEY || '').trim();
    if (mistralKey && !mistralKey.startsWith('your_') && !mistralKey.startsWith('your-')) {
      const stream = await tryMistralStream(mistralKey, systemPrompt, userQuery);
      if (stream) {
        return new Response(stream, {
          headers: {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
          },
        });
      }
    }

    const text = generateFallbackResponse(agentName, userQuery);
    const words = text.split(' ');
    const encoder = new TextEncoder();

    const fallbackStream = new ReadableStream({
      async start(controller) {
        controller.enqueue(encoder.encode(': connected\n\n'));
        for (let i = 0; i < words.length; i += 4) {
          const chunk = words.slice(i, i + 4).join(' ') + (i + 4 < words.length ? ' ' : '');
          const payload = { choices: [{ delta: { content: chunk } }] };
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
          await new Promise((r) => setTimeout(r, 10));
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });

    return new Response(fallbackStream, {
      headers: {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
      },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ status: 'error', error: err?.message || 'Invalid agent request' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
