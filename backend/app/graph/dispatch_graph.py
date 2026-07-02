"""
Dispatch graph.

Flow:

fetch_pending_leads
        ↓
trigger_calls

This graph is responsible for launching outbound Vapi calls for all
pending leads belonging to a company.
"""

from bson import ObjectId
from langgraph.graph import END, StateGraph

from app.db.mongo import customers_collection
from app.graph.state import DispatchState
from app.models.schemas import LeadStatus
from app.services.vapi_client import trigger_outbound_call


# ==========================================================
# Fetch Pending Leads
# ==========================================================

async def fetch_pending_leads(state: DispatchState) -> DispatchState:

    cursor = customers_collection.find(
        {
            "company_id": state["company_id"],
            "status": LeadStatus.PENDING.value,
        }
    )

    pending = [doc async for doc in cursor]

    return {
        "pending_customers": pending,
        "errors": [],
    }


# ==========================================================
# Trigger Calls
# ==========================================================

async def trigger_calls(state: DispatchState) -> DispatchState:

    triggered = 0
    errors = []

    for customer in state.get("pending_customers", []):

        try:

            result = await trigger_outbound_call(
                customer_name=customer["name"],
                customer_phone=customer["phone_number"],
                company_name=state["company_name"],
                company_prompt_instructions=state[
                    "company_prompt_instructions"
                ],
                customer_id=str(customer["_id"]),
                company_id=state["company_id"],
            )

            vapi_call_id = result.get("id")

            await customers_collection.update_one(
                {"_id": customer["_id"]},
                {
                    "$set": {
                        "status": LeadStatus.CALL_INITIATED.value,
                        "vapi_call_id": vapi_call_id,
                    }
                },
            )

            triggered += 1

        except Exception as exc:

            errors.append(
                {
                    "customer": customer["name"],
                    "error": str(exc),
                }
            )

    return {
        "calls_triggered": triggered,
        "errors": errors,
    }


# ==========================================================
# Graph
# ==========================================================

def build_dispatch_graph():

    graph = StateGraph(DispatchState)

    graph.add_node(
        "fetch_pending_leads",
        fetch_pending_leads,
    )

    graph.add_node(
        "trigger_calls",
        trigger_calls,
    )

    graph.set_entry_point(
        "fetch_pending_leads"
    )

    graph.add_edge(
        "fetch_pending_leads",
        "trigger_calls",
    )

    graph.add_edge(
        "trigger_calls",
        END,
    )

    return graph.compile()


dispatch_graph = build_dispatch_graph()