"""
Evaluation graph.

Flow:

classify_transcript
        ↓
update_status

Claude analyzes the transcript and extracts structured sales intelligence.
"""

import json

from bson import ObjectId
from langchain_anthropic import ChatAnthropic
from langgraph.graph import END, StateGraph

from app.config import settings
from app.db.mongo import customers_collection
from app.graph.state import EvaluationState


_llm = ChatAnthropic(
    model="claude-sonnet-4-6",
    api_key=settings.anthropic_api_key,
    temperature=0,
)


_SYSTEM_PROMPT = """
You are an expert AI Sales Manager responsible for qualifying real-estate leads.

You will receive:

1. Company context
2. Call summary
3. Full transcript

Your job is to analyze the customer's buying intent.

Return ONLY valid JSON.

Never invent information.

If something is not mentioned,
return null.

Lead Score:
0-100

Confidence:
0-100

Possible Status:

QUALIFIED

NOT_INTERESTED

NEEDS_REVIEW

Return EXACTLY:

{
    "status": "",
    "lead_score": 0,
    "confidence": 0,
    "intent": "",
    "budget": "",
    "timeline": "",
    "property_type": "",
    "location": "",
    "sentiment": "",
    "pain_points": [],
    "objections": [],
    "next_action": "",
    "follow_up_priority": "",
    "summary": "",
    "reasoning": ""
}
"""


async def classify_transcript(state: EvaluationState) -> EvaluationState:

    user_prompt = f"""
Company Context:

{state.get("company_prompt_instructions")}

Call Summary:

{state.get("summary")}

Transcript:

{state.get("transcript")}
"""

    response = await _llm.ainvoke(
        [
            {
                "role": "system",
                "content": _SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": user_prompt,
            },
        ]
    )

    try:

        parsed = json.loads(response.content)

    except Exception:

        parsed = {
            "status": "NEEDS_REVIEW",
            "lead_score": 0,
            "confidence": 0,
            "intent": None,
            "budget": None,
            "timeline": None,
            "property_type": None,
            "location": None,
            "sentiment": "Unknown",
            "pain_points": [],
            "objections": [],
            "next_action": "Manual Review",
            "follow_up_priority": "LOW",
            "summary": "Unable to parse model response.",
            "reasoning": "Claude returned invalid JSON.",
        }

    # Safety defaults

    parsed["lead_score"] = max(
        0,
        min(100, parsed.get("lead_score") or 0),
    )

    parsed["confidence"] = max(
        0,
        min(100, parsed.get("confidence") or 0),
    )

    status = parsed.get("status", "NEEDS_REVIEW")

    if status not in [
        "QUALIFIED",
        "NOT_INTERESTED",
        "NEEDS_REVIEW",
    ]:
        status = "NEEDS_REVIEW"

    return {

        "evaluated_status": status,

        "lead_score": parsed["lead_score"],

        "confidence": parsed["confidence"],

        "intent": parsed.get("intent"),

        "budget": parsed.get("budget"),

        "timeline": parsed.get("timeline"),

        "property_type": parsed.get("property_type"),

        "location": parsed.get("location"),

        "sentiment": parsed.get("sentiment"),

        "pain_points": parsed.get("pain_points", []),

        "objections": parsed.get("objections", []),

        "next_action": parsed.get("next_action"),

        "follow_up_priority": parsed.get("follow_up_priority"),

        "summary": parsed.get("summary"),

        "evaluation_reasoning": parsed.get("reasoning"),
    }


async def update_status(state: EvaluationState) -> EvaluationState:

    customer_id = state["customer_id"]

    update = {

        "status": state["evaluated_status"],

        "lead_score": state.get("lead_score"),

        "confidence": state.get("confidence"),

        "intent": state.get("intent"),

        "budget": state.get("budget"),

        "timeline": state.get("timeline"),

        "property_type": state.get("property_type"),

        "location": state.get("location"),

        "sentiment": state.get("sentiment"),

        "pain_points": state.get("pain_points", []),

        "objections": state.get("objections", []),

        "next_action": state.get("next_action"),

        "follow_up_priority": state.get("follow_up_priority"),

        "summary": state.get("summary"),
    }

    # Lead Temperature

    score = state.get("lead_score") or 0

    if score >= 90:
        update["lead_temperature"] = "HOT"

    elif score >= 70:
        update["lead_temperature"] = "WARM"

    elif score >= 40:
        update["lead_temperature"] = "LUKEWARM"

    else:
        update["lead_temperature"] = "COLD"

    await customers_collection().update_one(
        {
            "_id": ObjectId(customer_id)
            if ObjectId.is_valid(customer_id)
            else customer_id
        },
        {
            "$set": update
        },
    )

    return {}


def build_evaluation_graph():

    graph = StateGraph(EvaluationState)

    graph.add_node(
        "classify_transcript",
        classify_transcript,
    )

    graph.add_node(
        "update_status",
        update_status,
    )

    graph.set_entry_point(
        "classify_transcript"
    )

    graph.add_edge(
        "classify_transcript",
        "update_status",
    )

    graph.add_edge(
        "update_status",
        END,
    )

    return graph.compile()


evaluation_graph = build_evaluation_graph()