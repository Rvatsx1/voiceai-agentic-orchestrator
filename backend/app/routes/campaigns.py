from bson import ObjectId
from fastapi import APIRouter, HTTPException

from app.db.mongo import companies_collection
from app.graph.dispatch_graph import dispatch_graph

router = APIRouter()


@router.post("/companies/{company_id}/trigger-campaign")
async def trigger_campaign(company_id: str):
    """
    Starts the Dispatch Graph for the selected company.
    """

    company = await companies_collection.find_one(
        {
            "_id": ObjectId(company_id)
            if ObjectId.is_valid(company_id)
            else company_id
        }
    )

    if company is None:
        raise HTTPException(
            status_code=404,
            detail="Company not found",
        )

    result = await dispatch_graph.ainvoke(
        {
            "company_id": company_id,
            "company_name": company["name"],
            "company_prompt_instructions": company["prompt_instructions"],
        }
    )

    return {
        "success": True,
        "calls_triggered": result.get("calls_triggered", 0),
        "errors": result.get("errors", []),
    }