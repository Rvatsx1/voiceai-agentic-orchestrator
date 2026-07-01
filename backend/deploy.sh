#!/usr/bin/env bash
# Deploy the backend to GCP Cloud Run.
# Prereqs: gcloud CLI installed + authenticated (`gcloud auth login`),
# a GCP project created, and billing enabled (Cloud Run free tier covers this assignment).
#
# Usage:
#   PROJECT_ID=your-gcp-project ./deploy.sh
set -euo pipefail

PROJECT_ID="${PROJECT_ID:?Set PROJECT_ID env var to your GCP project id}"
REGION="${REGION:-asia-south1}"
SERVICE_NAME="${SERVICE_NAME:-voice-orchestrator-backend}"

echo "Building and deploying $SERVICE_NAME to project $PROJECT_ID in $REGION..."

gcloud config set project "$PROJECT_ID"

# Builds the Dockerfile in this directory via Cloud Build and deploys it to
# Cloud Run in one step. --allow-unauthenticated is required so Vapi's
# webhook can reach the public endpoint.
gcloud run deploy "$SERVICE_NAME" \
  --source . \
  --region "$REGION" \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars "MONGODB_DB_NAME=voice_orchestrator" \
  --set-secrets "MONGODB_URI=mongodb-uri:latest,VAPI_API_KEY=vapi-api-key:latest,VAPI_ASSISTANT_ID=vapi-assistant-id:latest,VAPI_PHONE_NUMBER_ID=vapi-phone-number-id:latest,ANTHROPIC_API_KEY=anthropic-api-key:latest,VAPI_WEBHOOK_SECRET=vapi-webhook-secret:latest"

echo "Deployed. Fetch the URL with:"
echo "  gcloud run services describe $SERVICE_NAME --region $REGION --format='value(status.url)'"
echo ""
echo "Then set PUBLIC_BASE_URL secret/env and update your Vapi assistant's server URL to:"
echo "  <that-url>/api/webhooks/vapi"
