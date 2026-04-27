# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Deployment

Always build first, then deploy using the Worker config:

```
npm run build
npx wrangler deploy --config wrangler.worker.toml
```

Live URL: https://futuremind-ai.kelvinthang.workers.dev

Do NOT use `wrangler pages deploy` — that deploys static assets only, without the Worker.

## Development

```
npm run dev      # Vite dev server (frontend only, no Worker)
npm run build    # Production build → ./static/
npm run preview  # Preview the built output locally
```

There is no test suite. There is no linter configured.

The Worker (`worker/index.ts`) cannot be tested via `npm run dev` — it only runs in Cloudflare's runtime. API routes (`/api/chat`, `/api/chatkit/session`, `/api/ics`) will 404 locally unless you run `npx wrangler dev --config wrangler.worker.toml` instead.

## Architecture

This is a Vite + React SPA (no SSR) served by a Cloudflare Worker that also handles all API routes.

**Two deployment artifacts:**
- `wrangler.toml` — legacy Pages-only config (ignore)
- `wrangler.worker.toml` — Worker + Assets binding (use this)

**Routing split in `App.jsx`:**
- `/a` and `/b` — bare OpenAI ChatKit embeds (`ChatKitPage`), no shell, no sidebar
- Everything else — wrapped in `ShellLayout` (header + left sidebar + right sidebar + main)

**Shell layout (`ShellLayout.jsx`):**
- Left sidebar: `SidebarChatHistory` — session list from `ChatHistoryContext`
- Right sidebar: `SidebarQuickActions` — quick links to school resources
- Both sidebars are independently collapsible
- `ChatHistoryProvider` and `TimetableProvider` are mounted here, wrapping all shell pages

**State management — two React contexts, both backed by `localStorage`:**
- `ChatHistoryContext` (`fm-chat-sessions`) — stores up to 100 chat sessions with messages, mode, and title auto-derived from the first user message
- `TimetableContext` (`fm-timetable-url`, `fm-timetable-events`) — stores the user's ICS calendar URL and parsed events; fetches via `/api/ics` proxy on load and on URL change

**Chat modes (`ChatPage.jsx`):**
The chat page has two modes toggled via `SegmentedTabs`:
- `rag` — calls `/api/chat` → Worker → OpenAI Responses API (`gpt-4.1`) with file search + web search tools
- `finetune` — same endpoint, mode is passed in the request body (Worker selects the appropriate workflow)

**ChatKit pages (`/a`, `/b`):**
Load OpenAI's hosted ChatKit web component from CDN, call `/api/chatkit/session` to get a `client_secret`, and pass it to the component. Workflow IDs come from `VITE_CHATKIT_RAG_WORKFLOW_ID` / `VITE_CHATKIT_FINETUNE_WORKFLOW_ID` (Vite env vars baked into the bundle at build time).

**Worker API routes (`worker/index.ts`):**
- `POST /api/chat` — proxies to OpenAI Responses API; uses tools defined in `shared/chat-config.json`
- `POST /api/chatkit/session` — creates a ChatKit session and returns `client_secret`
- `GET /api/ics?url=...` — CORS proxy for ICS/webcal feeds; validates `https:` only
- All other paths — served from the `./static` asset bundle; falls back to `index.html` for SPA routing

**Shared config (`shared/chat-config.json`):**
Imported by both the Worker (at runtime) and potentially the frontend. Contains the system prompt, RAG tool definitions (file search vector store IDs, web search settings), and default workflow IDs. Update this file to change AI behaviour without touching Worker code.

## Environment variables

Worker secrets (set via `wrangler secret put` or Cloudflare dashboard):
- `OPENAI_API_KEY`
- `OPENAI_VECTOR_STORE_ID`
- `CHATKIT_RAG_WORKFLOW_ID`
- `CHATKIT_FINETUNE_WORKFLOW_ID`

Vite build-time vars (in `.env`, not committed):
- `VITE_CHATKIT_RAG_WORKFLOW_ID`
- `VITE_CHATKIT_FINETUNE_WORKFLOW_ID`

See `.env.example` for the full list.
