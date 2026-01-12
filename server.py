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
STATIC_DIR = ROOT / "static"
INDEX_FILE = (
    STATIC_DIR / "index.html"
    if (STATIC_DIR / "index.html").exists()
    else ROOT / "index.html"
)

app = FastAPI()


class SessionRequest(BaseModel):
    user_id: str | None = None
    workflow_id: str | None = None
    refresh: str | None = None
    variant: str | None = None


@app.post("/api/chatkit/session")
async def create_chatkit_session(payload: SessionRequest) -> dict[str, str | None]:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Missing OPENAI_API_KEY environment variable.",
        )

    workflow_id = payload.workflow_id
    if not workflow_id:
        variant = (payload.variant or "").strip().lower()
        if variant in {"rag", "retrieval"}:
            workflow_id = os.getenv("CHATKIT_RAG_WORKFLOW_ID")
            if not workflow_id:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Missing CHATKIT_RAG_WORKFLOW_ID environment variable.",
                )
        elif variant in {"finetune", "fine-tune", "ft"}:
            workflow_id = os.getenv("CHATKIT_FINETUNE_WORKFLOW_ID")
            if not workflow_id:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Missing CHATKIT_FINETUNE_WORKFLOW_ID environment variable.",
                )
        else:
            workflow_id = os.getenv("CHATKIT_WORKFLOW_ID")

    if not workflow_id:
        workflow_id = "wf_68e50713b74081908fdf7dbaac08921505ab1be93608417d"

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
    if not INDEX_FILE.exists():
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Missing index.html. Please build the frontend first.",
        )
    return INDEX_FILE.read_text(encoding="utf-8")


if STATIC_DIR.exists():
    app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/{full_path:path}", response_class=HTMLResponse)
async def read_spa(full_path: str) -> str:
    if full_path.startswith("api/"):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Not found",
        )
    return await read_index()
