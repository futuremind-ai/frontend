# FutureMind ChatKit Demo

This project follows the official [ChatKit setup guide](https://platform.openai.com/docs/guides/chatkit#set-up-chatkit).
It embeds your Agent Builder workflow (wf_68e50713b74081908fdf7dbaac08921505ab1be93608417d) in a barebones web page and uses
FastAPI to create ChatKit sessions.

## Prerequisites

- Python 3.10 or newer (Microsoft Store Python 3.13 on Windows recommended; Homebrew python3 on macOS is fine)
- An OpenAI API key with access to ChatKit (OPENAI_API_KEY)

## Install dependencies

`ash
# macOS / Linux
python3 -m venv .venv
source .venv/bin/activate

# Windows PowerShell
# py -3.13 -m venv .venv
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
`

## Configure environment

`ash
# macOS / Linux
touch .env && cp .env.example .env

# Windows
# copy .env.example .env

# edit .env and set OPENAI_API_KEY if needed
`

## Run the app

`ash
uvicorn server:app --reload
`

Then open [http://localhost:8000](http://localhost:8000/) in your browser.
The page loads chatkit.js, requests a client secret from /api/chatkit/session, and renders the official ChatKit UI.

## File structure

- server.py – FastAPI service that follows the docs snippet to create ChatKit sessions.
- index.html – Minimal frontend that loads chatkit.js and connects to the workflow.
- .env – Secrets and workflow ID (never commit real keys).
- static/ – Placeholder for any future static assets.

You can now iterate by editing the workflow in Agent Builder, or extend the FastAPI service if you need user auth or logging.

