"""Thin client around the Vapi REST API.

Docs: https://docs.vapi.ai/api-reference/calls/create

We trigger an outbound call by POSTing to /call with:
  - assistantId: the pre-configured Vapi assistant
  - phoneNumberId: the Vapi phone number to call FROM
  - customer.number: the lead's phone number to call TO
  - assistantOverrides.variableValues: dynamic context injected into the
    assistant prompt.
"""

import httpx
from app.config import settings

VAPI_BASE_URL = "https://api.vapi.ai"


async def trigger_outbound_call(
    customer_name: str,
    customer_phone: str,
    company_name: str,
    company_prompt_instructions: str,
    customer_id: str,
    company_id: str,
) -> dict:
    headers = {
        "Authorization": f"Bearer {settings.vapi_api_key}",
        "Content-Type": "application/json",
    }

    payload = {
        "assistantId": settings.vapi_assistant_id,
        "phoneNumberId": settings.vapi_phone_number_id,
        "customer": {
            "number": customer_phone
        },
        "assistantOverrides": {
            "variableValues": {
                "customerName": customer_name,
                "companyName": company_name,
                "companyInstructions": company_prompt_instructions,
            },
            "metadata": {
                "customer_id": customer_id,
                "company_id": company_id,
            },
        },
    }

    print("\n========== VAPI REQUEST ==========")
    print("URL:", f"{VAPI_BASE_URL}/call")
    print("Assistant ID:", settings.vapi_assistant_id)
    print("Phone Number ID:", settings.vapi_phone_number_id)
    print("API Key Loaded:", bool(settings.vapi_api_key))
    print("Headers:", headers)
    print("Payload:", payload)

    async with httpx.AsyncClient(timeout=30.0) as client:
        resp = await client.post(
            f"{VAPI_BASE_URL}/call",
            headers=headers,
            json=payload,
        )

    print("\n========== VAPI RESPONSE ==========")
    print("Status:", resp.status_code)
    print("Response:", resp.text)

    resp.raise_for_status()

    return resp.json()