"""Dispatch graph.

Flow: fetch_pending_leads -> trigger_calls -> mark_initiated

Single linear graph kept intentionally simple — the assignment doesn't need
branching here, it needs a clean demonstration of state passing between nodes
and a real side-effecting action (the Vapi call) driven by graph state.
"""
from bson import ObjectId
from langgraph.graph import StateGraph, END

from app.db.mongo import customers_collection
from app.graph.state import DispatchState
from app.models.schemas import LeadStatus
from app.services.vapi_client import trigger_outbound_call


async def fetch_pending_leads(state: DispatchState) -> DispatchState:
    cursor = customers_collection().find(
        {"company_id": state["company_id"], "status": LeadStatus.PENDING.value}
    )
    pending = [doc async for doc in cursor]
    return {"pending_customers": pending, "errors": []}


async def trigger_calls(state: DispatchState) -> DispatchState:
    errors = []
    triggered = 0

    for customer in state.get("pending_customers", []):
        try:
            result = await trigger_outbound_call(
                customer_name=customer["name"],
                customer_phone=customer["phone_number"],
                company_name=state["company_name"],
                company_prompt_instructions=state["company_prompt_instructions"],
                customer_id=str(customer["_id"]),
                company_id=state["company_id"],
            )
            vapi_call_id = result.get("id")

            await customers_collection().update_one(
                {"_id": ObjectId(customer["_id"]) if isinstance(customer["_id"], str) else customer["_id"]},
                {"$set": {"status": LeadStatus.CALL_INITIATED.value, "vapi_call_id": vapi_call_id}},
            )
            triggered += 1
        except Exception as exc:  # noqa: BLE001 — surfaced to caller, not swallowed
            errors.append(f"{customer.get('name')}: {exc}")

    return {"calls_triggered": triggered, "errors": errors}


def build_dispatch_graph():
    graph = StateGraph(DispatchState)
    graph.add_node("fetch_pending_leads", fetch_pending_leads)
    graph.add_node("trigger_calls", trigger_calls)

    graph.set_entry_point("fetch_pending_leads")
    graph.add_edge("fetch_pending_leads", "trigger_calls")
    graph.add_edge("trigger_calls", END)

    return graph.compile()


dispatch_graph = build_dispatch_graph()
