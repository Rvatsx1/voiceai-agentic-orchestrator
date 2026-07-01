from fastapi import APIRouter, HTTPException
from bson import ObjectId

from app.db.mongo import companies_collection
from app.graph.dispatch_graph import dispatch_graph

router = APIRouter()


@router.post("/companies/{company_id}/trigger-campaign")
async def trigger_campaign(company_id: str):
    """Kicks off the Dispatch graph: fetch PENDING leads for this company,
    place outbound Vapi calls, mark them CALL_INITIATED."""
    company = await companies_collection().find_one({"_id": ObjectId(company_id)})
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    result = await dispatch_graph.ainvoke(
        {
            "company_id": company_id,
            "company_name": company["name"],
            "company_prompt_instructions": company["prompt_instructions"],
        }
    )

    return {
        "calls_triggered": result.get("calls_triggered", 0),
        "errors": result.get("errors", []),
        "pending_count": len(result.get("pending_customers", [])),
    }
