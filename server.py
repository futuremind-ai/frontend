import os
from pathlib import Path

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

load_dotenv()

ROOT = Path(__file__).resolve().parent
INDEX_FILE = ROOT / "index.html"

app = FastAPI()


class SessionRequest(BaseModel):
    user_id: str | None = None
    workflow_id: str | None = None
    refresh: str | None = None


@app.post("/api/chatkit/session")
async def create_chatkit_session(payload: SessionRequest) -> dict[str, str | None]:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Missing OPENAI_API_KEY environment variable.",
        )

    workflow_id = (
        payload.workflow_id
        or os.getenv("CHATKIT_WORKFLOW_ID")
        or "wf_68e50713b74081908fdf7dbaac08921505ab1be93608417d"
    )

    api_base = os.getenv("CHATKIT_API_BASE", "https://api.openai.com")

    request_body = {
        "workflow": {"id": workflow_id},
        "user": payload.user_id or "guest-user",
    }
    
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        "OpenAI-Beta": "chatkit_beta=v1",
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(
            f"{api_base.rstrip('/')}/v1/chatkit/sessions",
            json=request_body,
            headers=headers,
        )

    if response.status_code >= 400:
        try:
            error_payload = response.json()
        except ValueError:
            error_payload = {"error": response.text}
        raise HTTPException(
            status_code=response.status_code,
            detail=error_payload.get("error")
            or error_payload.get("message")
            or "Failed to create ChatKit session.",
        )

    data = response.json()
    return {
        "client_secret": data.get("client_secret"),
        "expires_after": data.get("expires_after"),
    }


@app.get("/", response_class=HTMLResponse)
async def read_index() -> str:
    return INDEX_FILE.read_text(encoding="utf-8")


static_dir = ROOT / "static"
if static_dir.exists():
    app.mount("/static", StaticFiles(directory=static_dir), name="static")
