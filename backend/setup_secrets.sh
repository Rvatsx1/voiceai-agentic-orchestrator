#!/usr/bin/env bash
# One-time setup: create the GCP Secret Manager secrets that deploy.sh references.
# Run this BEFORE deploy.sh, after filling in your real values below or via env vars.
set -euo pipefail

PROJECT_ID="${PROJECT_ID:?Set PROJECT_ID env var}"
gcloud config set project "$PROJECT_ID"

create_secret() {
  local name="$1" value="$2"
  if gcloud secrets describe "$name" >/dev/null 2>&1; then
    echo -n "$value" | gcloud secrets versions add "$name" --data-file=-
  else
    echo -n "$value" | gcloud secrets create "$name" --data-file=- --replication-policy=automatic
  fi
}

create_secret mongodb-uri          "${MONGODB_URI:?}"
create_secret vapi-api-key         "${VAPI_API_KEY:?}"
create_secret vapi-assistant-id    "${VAPI_ASSISTANT_ID:?}"
create_secret vapi-phone-number-id "${VAPI_PHONE_NUMBER_ID:?}"
create_secret anthropic-api-key    "${ANTHROPIC_API_KEY:?}"
create_secret vapi-webhook-secret  "${VAPI_WEBHOOK_SECRET:?}"

echo "Secrets created/updated. You can now run ./deploy.sh"
