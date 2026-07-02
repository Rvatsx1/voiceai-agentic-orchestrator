"""
FastAPI application entrypoint.
"""

import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routes import companies, campaigns, webhooks

load_dotenv()

app = FastAPI(
    title="VoiceAI — Multi-Tenant Agentic Voice Orchestrator"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================================================
# API Routes
# ==========================================================

app.include_router(companies.router, prefix="/api")
app.include_router(campaigns.router, prefix="/api")
app.include_router(webhooks.router, prefix="/api")

# ==========================================================
# Health Check
# ==========================================================

@app.get("/api/health")
async def health():
    return {
        "status": "ok",
        "version": "2.0.0",
    }

# ==========================================================
# Static Frontend (optional)
# ==========================================================

static_dir = os.path.join(
    os.path.dirname(__file__),
    "..",
    "static",
)

if os.path.isdir(static_dir):
    app.mount(
        "/",
        StaticFiles(
            directory=static_dir,
            html=True,
        ),
        name="static",
    )