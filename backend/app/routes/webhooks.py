"""
Webhook endpoint that Vapi calls when a call ends.
"""

from fastapi import APIRouter, Header, HTTPException, Request

from app.config import settings
from app.db.mongo import call_logs_collection, companies_collection
from app.graph.evaluation_graph import evaluation_graph
from app.models.schemas import CallLog

router = APIRouter()


@router.post("/webhooks/vapi")
async def vapi_webhook(
    request: Request,
    x_vapi_secret: str | None = Header(default=None),
):
    if x_vapi_secret != settings.vapi_webhook_secret:
        raise HTTPException(status_code=401, detail="Invalid webhook secret")

    body = await request.json()

    message = body.get("message", {})

    if message.get("type") != "end-of-call-report":
        return {"ignored": True}

    call = message.get("call", {})

    metadata = (call.get("assistantOverrides") or {}).get("metadata", {})

    customer_id = metadata.get("customer_id")
    company_id = metadata.get("company_id")

    vapi_call_id = call.get("id")

    transcript = message.get("transcript", "")
    summary = message.get("summary")

    if not customer_id or not company_id:
        raise HTTPException(
            status_code=400,
            detail="Missing customer/company metadata on call",
        )

    company = await companies_collection().find_one(
        {
            "_id": __to_object_id(company_id)
        }
    )

    company_prompt = ""

    if company:
        company_prompt = company.get("prompt_instructions", "")

    # ---------------------------------------------
    # AI Evaluation
    # ---------------------------------------------

    eval_result = await evaluation_graph.ainvoke(
        {
            "company_id": company_id,
            "customer_id": customer_id,
            "vapi_call_id": vapi_call_id,
            "transcript": transcript,
            "summary": summary,
            "company_prompt_instructions": company_prompt,
        }
    )

    # ---------------------------------------------
    # Save AI evaluation into webhook payload
    # ---------------------------------------------

    body["ai_evaluation"] = {
        "status": eval_result.get("evaluated_status"),
        "lead_score": eval_result.get("lead_score"),
        "confidence": eval_result.get("confidence"),
        "intent": eval_result.get("intent"),
        "budget": eval_result.get("budget"),
        "timeline": eval_result.get("timeline"),
        "property_type": eval_result.get("property_type"),
        "location": eval_result.get("location"),
        "sentiment": eval_result.get("sentiment"),
        "pain_points": eval_result.get("pain_points"),
        "objections": eval_result.get("objections"),
        "next_action": eval_result.get("next_action"),
        "follow_up_priority": eval_result.get("follow_up_priority"),
        "summary": eval_result.get("summary"),
        "reasoning": eval_result.get("evaluation_reasoning"),
    }

    # ---------------------------------------------
    # Persist Call Log
    # ---------------------------------------------

    log = CallLog(
        company_id=company_id,
        customer_id=customer_id,
        vapi_call_id=vapi_call_id or "",
        transcript=transcript,
        summary=summary,
        evaluated_status=eval_result.get("evaluated_status"),
        evaluation_reasoning=eval_result.get("evaluation_reasoning"),
        raw_webhook_payload=body,
    )

    await call_logs_collection().insert_one(
        log.model_dump(
            by_alias=True,
            exclude={"id"},
        )
    )

    return {
        "status": "processed",
        "customer_id": customer_id,
        "company_id": company_id,
        "vapi_call_id": vapi_call_id,
        "evaluation": body["ai_evaluation"],
    }


def __to_object_id(value: str):
    from bson import ObjectId

    return ObjectId(value) if ObjectId.is_valid(value) else value