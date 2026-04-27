import chatConfig from '../shared/chat-config.json';

type SessionRequest = {
  user_id?: string | null;
  workflow_id?: string | null;
  refresh?: string | null;
  variant?: string | null;
};

type Env = {
  OPENAI_API_KEY?: string;
  OPENAI_VECTOR_STORE_ID?: string;
  CHATKIT_WORKFLOW_ID?: string;
  CHATKIT_RAG_WORKFLOW_ID?: string;
  CHATKIT_FINETUNE_WORKFLOW_ID?: string;
  CHATKIT_API_BASE?: string;
  ASSETS: { fetch: (request: Request) => Promise<Response> };
};

const SYSTEM_PROMPT = chatConfig.systemPrompt;

function buildRagTools(vectorStoreId: string) {
  return chatConfig.ragTools.map((tool: any) =>
    tool.type === 'file_search' && vectorStoreId
      ? { ...tool, vector_store_ids: [vectorStoreId] }
      : tool
  );
}

async function handleChat(request: Request, env: Env): Promise<Response> {
  const apiKey = env.OPENAI_API_KEY;
  if (!apiKey) return jsonResponse({ error: 'Missing OPENAI_API_KEY' }, { status: 500 });

  let body: any = {};
  try { body = await request.json(); } catch { /* empty body */ }

  const history: { role: string; content: string }[] = Array.isArray(body.history) ? body.history : [];
  const message: string = typeof body.message === 'string' ? body.message : '';
  if (!message) return jsonResponse({ error: 'message is required' }, { status: 400 });

  const inputMessages = [
    ...history.map((m) => ({ role: m.role, content: m.content })),
    { role: 'user', content: message },
  ];

  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4.1',
      instructions: SYSTEM_PROMPT,
      input: inputMessages,
      tools: buildRagTools(env.OPENAI_VECTOR_STORE_ID || ''),
      temperature: 1,
      top_p: 1,
      max_output_tokens: 2048,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as any;
    return jsonResponse({ error: err?.error?.message || 'OpenAI request failed' }, { status: res.status });
  }

  const data = await res.json() as any;
  // output_text is a convenience property but may be absent when tools run;
  // fall back to extracting text from the output array directly.
  const text: string =
    data.output_text ??
    (data.output as any[])
      ?.filter((item: any) => item.type === 'message')
      ?.flatMap((item: any) => item.content ?? [])
      ?.filter((c: any) => c.type === 'output_text')
      ?.map((c: any) => c.text ?? '')
      ?.join('') ??
    '';
  return jsonResponse({ message: text });
}

function jsonResponse(body: unknown, init: ResponseInit & { status?: number } = {}) {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(body), { ...init, headers });
}

async function handleCreateChatkitSession(request: Request, env: Env): Promise<Response> {
  const apiKey = env.OPENAI_API_KEY;
  if (!apiKey) {
    return jsonResponse({ error: 'Missing OPENAI_API_KEY environment variable.' }, { status: 500 });
  }

  let payload: SessionRequest = {};
  try {
    payload = (await request.json()) as SessionRequest;
  } catch {
    payload = {};
  }

  let workflowId = payload.workflow_id || null;
  if (!workflowId) {
    const variant = (payload.variant || '').toLowerCase().trim();
    if (variant === 'rag' || variant === 'retrieval') {
      workflowId = env.CHATKIT_RAG_WORKFLOW_ID || null;
      if (!workflowId) {
        return jsonResponse({ error: 'Missing CHATKIT_RAG_WORKFLOW_ID environment variable.' }, { status: 500 });
      }
    } else if (variant === 'finetune' || variant === 'fine-tune' || variant === 'ft') {
      workflowId = env.CHATKIT_FINETUNE_WORKFLOW_ID || null;
      if (!workflowId) {
        return jsonResponse({ error: 'Missing CHATKIT_FINETUNE_WORKFLOW_ID environment variable.' }, { status: 500 });
      }
    } else {
      workflowId = env.CHATKIT_WORKFLOW_ID || null;
    }
  }

  if (!workflowId) {
    workflowId = env.CHATKIT_RAG_WORKFLOW_ID || '';
  }
  const userId = payload.user_id || 'guest-user';

  const apiBase = env.CHATKIT_API_BASE || 'https://api.openai.com';
  const sessionUrl = `${apiBase.replace(/\/+$/, '')}/v1/chatkit/sessions`;

  const upstreamResponse = await fetch(sessionUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'OpenAI-Beta': 'chatkit_beta=v1',
    },
    body: JSON.stringify({
      workflow: { id: workflowId },
      user: userId,
    }),
  });

  const text = await upstreamResponse.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!upstreamResponse.ok) {
    const message =
      data?.error?.message ||
      (typeof data?.error === 'string' ? data.error : undefined) ||
      data?.message ||
      text ||
      'Failed to create ChatKit session.';
    return jsonResponse({ error: message }, { status: upstreamResponse.status });
  }

  return jsonResponse({
    client_secret: data?.client_secret ?? null,
    expires_after: data?.expires_after ?? null,
  });
}

function toAssetRequest(request: Request) {
  const url = new URL(request.url);

  if (url.pathname === '/static') {
    url.pathname = '/static/';
  }

  if (url.pathname.startsWith('/static/')) {
    url.pathname = url.pathname.replace(/^\/static/, '') || '/';
    if (url.pathname === '/') url.pathname = '/index.html';
  }

  return new Request(url.toString(), request);
}

function wantsHtml(request: Request) {
  const accept = request.headers.get('Accept') || '';
  return accept.includes('text/html');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (request.method !== 'POST') return jsonResponse({ error: 'Method Not Allowed' }, { status: 405 });
      return handleChat(request, env);
    }

    if (url.pathname === '/api/chatkit/session') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 });
      }
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method Not Allowed' }, { status: 405 });
      }
      return handleCreateChatkitSession(request, env);
    }

    if (url.pathname === '/api/ics') {
      if (request.method !== 'GET') return jsonResponse({ error: 'Method Not Allowed' }, { status: 405 });
      const target = url.searchParams.get('url');
      if (!target) return new Response('missing url', { status: 400 });
      let parsed: URL;
      try { parsed = new URL(target); } catch { return new Response('bad url', { status: 400 }); }
      if (parsed.protocol === 'webcal:' || parsed.protocol === 'http:') parsed.protocol = 'https:';
      if (parsed.protocol !== 'https:') return new Response('https only', { status: 400 });
      let upstream: Response;
      try {
        upstream = await fetch(parsed.toString(), { headers: { 'User-Agent': 'futuremind-ai/1.0' } });
      } catch {
        return new Response('fetch failed', { status: 502 });
      }
      const text = await upstream.text();
      if (!text.trimStart().startsWith('BEGIN:VCALENDAR')) return new Response('not an ICS feed', { status: 502 });
      return new Response(text, {
        status: 200,
        headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'public, max-age=300' },
      });
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'Not found' }, { status: 404 });
    }

    const assetResponse = await env.ASSETS.fetch(toAssetRequest(request));
    if (assetResponse.status !== 404) return assetResponse;

    if ((request.method === 'GET' || request.method === 'HEAD') && wantsHtml(request)) {
      const indexUrl = new URL(request.url);
      indexUrl.pathname = '/index.html';
      return env.ASSETS.fetch(new Request(indexUrl.toString(), request));
    }

    return assetResponse;
  },
};
