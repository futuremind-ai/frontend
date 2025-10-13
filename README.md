# FutureMind ChatKit Demo

This repo follows OpenAI’s [ChatKit setup guide](https://platform.openai.com/docs/guides/chatkit#set-up-chatkit). It hosts a minimal FastAPI backend that exchanges a ChatKit session token and serves a barebones HTML page embedding your Agent Builder workflow (`wf_68e50713b74081908fdf7dbaac08921505ab1be93608417d`).

## Prerequisites

- Python 3.10+  
  - Windows: Microsoft Store Python 3.13 (recommended)  
  - macOS: Homebrew `python3`
- OpenAI API key with ChatKit beta access (`OPENAI_API_KEY`)

## 1. Install dependencies

```bash
# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

```powershell
# Windows PowerShell
py -3.13 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 2. Configure environment

```bash
# macOS / Linux
cp .env.example .env
```

```powershell
# Windows
copy .env.example .env
```

Edit `.env` and set `OPENAI_API_KEY` (and change the workflow ID if you use a different one).

## 3. Run the app

```bash
uvicorn server:app --reload
```

Open [http://localhost:8000](http://localhost:8000/) in your browser. The page loads `chatkit.js`, calls `/api/chatkit/session` to exchange your API key for a `client_secret`, and renders the standard ChatKit UI.

## File structure

- `server.py` – FastAPI backend that creates ChatKit sessions using your workflow ID.
- `index.html` – Minimal frontend that embeds ChatKit.
- `requirements.txt` – Python dependencies.
- `.env` – Environment variables (never commit real keys).
- `static/` – Placeholder for future assets.

## Deployment notes

- Keep `.env` out of version control.  
- Regenerate your `client_secret` by refreshing the page; the backend never stores it.  
- Customize the workflow in Agent Builder—no code changes are needed as long as the workflow ID stays valid.
