type SessionRequest = {
  user_id?: string | null;
  workflow_id?: string | null;
  refresh?: string | null;
  variant?: string | null;
};

type Env = {
  OPENAI_API_KEY?: string;
  CHATKIT_WORKFLOW_ID?: string;
  CHATKIT_RAG_WORKFLOW_ID?: string;
  CHATKIT_FINETUNE_WORKFLOW_ID?: string;
  CHATKIT_API_BASE?: string;
};

const DEFAULT_WORKFLOW_ID = 'wf_68e50713b74081908fdf7dbaac08921505ab1be93608417d';

function jsonResponse(body: unknown, init: ResponseInit & { status?: number } = {}) {
  const headers = new Headers(init.headers);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(body), { ...init, headers });
}

async function parseJson<T>(request: Request): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

export async function onRequest(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method Not Allowed' }, { status: 405 });
  }

  const apiKey = env.OPENAI_API_KEY;
  if (!apiKey) {
    return jsonResponse({ error: 'Missing OPENAI_API_KEY environment variable.' }, { status: 500 });
  }

  const payload = (await parseJson<SessionRequest>(request)) ?? {};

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
    workflowId = DEFAULT_WORKFLOW_ID;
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
