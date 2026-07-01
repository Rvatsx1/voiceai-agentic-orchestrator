from datetime import datetime, timezone
from enum import StrEnum
from typing import Optional
from pydantic import BaseModel, Field


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class LeadStatus(StrEnum):
    PENDING = "PENDING"
    CALL_INITIATED = "CALL_INITIATED"
    QUALIFIED = "QUALIFIED"
    NOT_INTERESTED = "NOT_INTERESTED"
    NEEDS_REVIEW = "NEEDS_REVIEW"
    FAILED = "FAILED"
    
class LeadEvaluation(BaseModel):
    """Structured AI evaluation returned by Claude."""

    status: LeadStatus

    lead_score: int = Field(ge=0, le=100)

    confidence: int = Field(ge=0, le=100)

    intent: Optional[str] = None

    budget: Optional[str] = None

    timeline: Optional[str] = None

    property_type: Optional[str] = None

    location: Optional[str] = None

    sentiment: Optional[str] = None

    pain_points: list[str] = Field(default_factory=list)

    objections: list[str] = Field(default_factory=list)

    next_action: Optional[str] = None

    follow_up_priority: Optional[str] = None

    summary: Optional[str] = None

    reasoning: Optional[str] = None

class Company(BaseModel):
    """A tenant. `prompt_instructions` is injected into the Vapi system prompt
    so each tenant's agent sounds like it belongs to that business."""

    id: Optional[str] = Field(default=None, alias="_id")
    name: str
    prompt_instructions: str
    created_at: datetime = Field(default_factory=utc_now)


class Customer(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")

    company_id: str

    name: str

    phone_number: str

    status: LeadStatus = LeadStatus.PENDING

    vapi_call_id: Optional[str] = None

    # -----------------------------
    # AI Evaluation Fields
    # -----------------------------

    lead_score: Optional[int] = None

    confidence: Optional[int] = None

    intent: Optional[str] = None

    budget: Optional[str] = None

    timeline: Optional[str] = None

    property_type: Optional[str] = None

    location: Optional[str] = None

    sentiment: Optional[str] = None

    summary: Optional[str] = None

    next_action: Optional[str] = None

    follow_up_priority: Optional[str] = None

    pain_points: list[str] = Field(default_factory=list)

    objections: list[str] = Field(default_factory=list)

    created_at: datetime = Field(default_factory=utc_now)

    updated_at: datetime = Field(default_factory=utc_now)

class CallLog(BaseModel):
    """Persisted record of a single Vapi call, including transcript + LLM evaluation."""

    id: Optional[str] = Field(default=None, alias="_id")
    company_id: str
    customer_id: str
    vapi_call_id: str
    transcript: Optional[str] = None
    summary: Optional[str] = None
    evaluated_status: Optional[LeadStatus] = None
    evaluation_reasoning: Optional[str] = None
    raw_webhook_payload: Optional[dict] = None
    created_at: datetime = Field(default_factory=utc_now)
