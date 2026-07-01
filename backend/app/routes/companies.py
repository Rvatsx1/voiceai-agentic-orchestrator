from fastapi import APIRouter, HTTPException
from bson import ObjectId

from app.db.mongo import companies_collection, customers_collection
from app.db.serialize import serialize_doc, serialize_many

router = APIRouter()


@router.get("/companies")
async def list_companies():
    docs = [doc async for doc in companies_collection.find({})]
    return serialize_many(docs)


@router.get("/companies/{company_id}/customers")
async def list_customers(company_id: str):
    docs = [
        doc async for doc in customers_collection.find(
            {"company_id": company_id}
        )
    ]
    return serialize_many(docs)


@router.get("/customers/{customer_id}")
async def get_customer(customer_id: str):
    doc = await customers_collection.find_one(
        {"_id": ObjectId(customer_id)}
    )

    if not doc:
        raise HTTPException(
            status_code=404,
            detail="Customer not found",
        )

    return serialize_doc(doc)