import type { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  const { messages, apiKey } = await req.json();
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'Missing DeepSeek API key.' }), { status: 400 });
  }

  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages,
      stream: true,
    }),
  });

  if (!response.body) {
    return new Response(JSON.stringify({ error: 'No response body from DeepSeek.' }), { status: 500 });
  }

  return new Response(response.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
    },
  });
}
