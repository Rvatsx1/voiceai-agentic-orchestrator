# Multi-Tenant Agentic Voice Orchestrator

A multi-tenant voice AI system for outbound lead qualification. Companies
(tenants) upload leads; the system calls them via Vapi AI, qualifies them in
conversation, and an LLM-driven LangGraph evaluation agent updates each
lead's status based on the call transcript — no hardcoded keyword matching.

## Architecture

```
frontend (React + Tailwind)  --->  backend (FastAPI)  --->  MongoDB
                                         |
                                         |--- Dispatch Graph (LangGraph) ---> Vapi AI (outbound call)
                                         |
                                         <--- webhook (end-of-call-report) ---
                                         |
                                         |--- Evaluation Graph (LangGraph) ---> Claude (transcript classification)
```

### LangGraph design

**Dispatch graph** (`backend/app/graph/dispatch_graph.py`) — runs when an
admin clicks "Trigger Campaign" for a tenant:

1. `fetch_pending_leads` — queries Mongo for all `PENDING` customers under
   the given `company_id`, puts them in state.
2. `trigger_calls` — for each pending lead, calls the Vapi REST API with
   dynamic context (customer name, company name, company-specific prompt
   instructions) injected via `assistantOverrides.variableValues`, then
   updates that customer's status to `CALL_INITIATED` in Mongo.

**Evaluation graph** (`backend/app/graph/evaluation_graph.py`) — runs when
the `/api/webhooks/vapi` endpoint receives an `end-of-call-report` event:

1. `classify_transcript` — sends the transcript + company context to Claude
   with a structured-output instruction, asking it to reason about whether
   the lead is `QUALIFIED`, `NOT_INTERESTED`, or — if the model isn't
   confident — `NEEDS_REVIEW` (bonus: human-in-the-loop fallback instead of
   forcing a guess).
2. `update_status` — writes the resulting status back to the customer's
   document in Mongo.

State is passed between nodes as a `TypedDict` (`DispatchState` /
`EvaluationState`), and each graph is compiled once at import time and
invoked per-request via `.ainvoke()`.

## Project layout

```
backend/
  app/
    main.py              FastAPI app + router registration
    config.py             env-driven settings
    db/mongo.py            Motor (async Mongo) connection + collections
    models/schemas.py      Pydantic models: Company, Customer, CallLog
    services/vapi_client.py  Vapi REST API client
    graph/                  LangGraph state + dispatch + evaluation graphs
    routes/                 companies, campaigns (trigger), webhooks
  scripts/seed.py           seeds 2 companies + 5 mock leads
  Dockerfile                multi-stage build
  deploy.sh / setup_secrets.sh   Cloud Run deployment
frontend/
  src/App.jsx               tenant selector + lead table + trigger button + polling
  src/api/client.js          fetch wrapper for the backend API
  Dockerfile
```

## Local setup

### Prerequisites
- Python 3.11+
- Node 20+
- A free MongoDB Atlas cluster (M0 tier) — get a connection string
- A free Vapi.ai account with a configured Voice Assistant + phone number
- An Anthropic API key (for the evaluation LLM)

### 1. Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill in MONGODB_URI, VAPI_*, ANTHROPIC_API_KEY, etc.
python -m scripts.seed  # seeds mock companies + leads
uvicorn app.main:app --reload --port 8000
```

Backend now runs at `http://localhost:8000`. Health check: `GET /health`.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_BASE_URL=http://localhost:8000/api
npm run dev
```

Dashboard runs at `http://localhost:5173`.

### 3. Webhook testing locally

Vapi needs a public URL to send the `end-of-call-report` webhook to. For
local testing, tunnel your backend with `ngrok http 8000` and set that
ngrok URL + `/api/webhooks/vapi` as your Vapi assistant's Server URL, with
the `X-Vapi-Secret` header set to match `VAPI_WEBHOOK_SECRET` in your `.env`.

## Cloud Run deployment

```bash
cd backend
export PROJECT_ID=your-gcp-project
export MONGODB_URI=...
export VAPI_API_KEY=...
export VAPI_ASSISTANT_ID=...
export VAPI_PHONE_NUMBER_ID=...
export ANTHROPIC_API_KEY=...
export VAPI_WEBHOOK_SECRET=...

./setup_secrets.sh   # creates/updates GCP Secret Manager secrets
./deploy.sh           # builds via Cloud Build + deploys to Cloud Run, unauthenticated
```

After deploy, grab the service URL and:
1. Set it as the Vapi assistant's Server URL (`<url>/api/webhooks/vapi`),
   with the `X-Vapi-Secret` header configured to match your secret.
2. Build the frontend with `VITE_API_BASE_URL=<backend-url>/api` and deploy
   it (Cloud Run, Vercel, Netlify, or static hosting — any is fine).

## Database schema

- **companies**: `_id, name, prompt_instructions, created_at`
- **customers**: `_id, company_id, name, phone_number, status, vapi_call_id, created_at, updated_at`
  - `status` ∈ `PENDING | CALL_INITIATED | QUALIFIED | NOT_INTERESTED | NEEDS_REVIEW | FAILED`
- **call_logs**: `_id, company_id, customer_id, vapi_call_id, transcript, summary, evaluated_status, evaluation_reasoning, raw_webhook_payload, created_at`

## Notes on scope

This is a 48-hour prototype, not a production system. Known simplifications:
webhook auth is a shared-secret header rather than HMAC signature
verification; the frontend polls every 5s rather than using
websockets/SSE; there's no retry/backoff on Vapi API failures (errors are
surfaced to the admin in the trigger response instead).
