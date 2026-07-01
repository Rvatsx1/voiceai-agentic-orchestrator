from typing import Optional, TypedDict


class DispatchState(TypedDict, total=False):
    """State threaded through the Dispatch graph (one run per company)."""

    company_id: str
    company_name: str
    company_prompt_instructions: str
    pending_customers: list[dict]
    calls_triggered: int
    errors: list[str]


class EvaluationState(TypedDict, total=False):
    """State threaded through the Evaluation graph (one run per finished call)."""

    company_id: str
    customer_id: str
    vapi_call_id: str

    transcript: str
    summary: Optional[str]

    company_prompt_instructions: str

    # AI Evaluation
    evaluated_status: Optional[str]
    evaluation_reasoning: Optional[str]

    lead_score: Optional[int]
    confidence: Optional[int]

    intent: Optional[str]
    budget: Optional[str]
    timeline: Optional[str]

    property_type: Optional[str]
    location: Optional[str]

    sentiment: Optional[str]

    pain_points: list[str]
    objections: list[str]

    next_action: Optional[str]
    follow_up_priority: Optional[str]