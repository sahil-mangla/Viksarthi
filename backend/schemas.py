from pydantic import BaseModel
from datetime import datetime
from typing import Optional


# ─── VITT (Finance) Schemas ─────────────────────────────────────────────────────
class TransactionCreate(BaseModel):
    merchant: str
    category: str
    amount: float
    location: Optional[str] = None

class TransactionOut(BaseModel):
    id: int
    merchant: str
    category: str
    amount: float
    location: Optional[str]
    timestamp: datetime
    flagged: bool
    ai_advice: Optional[str]
    class Config:
        from_attributes = True

class BudgetCreate(BaseModel):
    category: str
    weekly_limit: float

class BudgetOut(BaseModel):
    id: int
    category: str
    weekly_limit: float
    current_spent: float
    class Config:
        from_attributes = True

class SpendingSummary(BaseModel):
    total_spent: float
    total_flagged: int
    categories: dict  # { "Cafe": 1200, "Groceries": 800 }
    ai_insights: list[str]


# ─── SAMAY (Time) Schemas ───────────────────────────────────────────────────────
class TimeEntryCreate(BaseModel):
    context: str
    start_time: datetime
    end_time: Optional[datetime] = None

class TimeEntryOut(BaseModel):
    id: int
    context: str
    start_time: datetime
    end_time: Optional[datetime]
    duration_minutes: Optional[float]
    ai_suggestion: Optional[str]
    class Config:
        from_attributes = True

class ScheduleSummary(BaseModel):
    total_hours_tracked: float
    context_breakdown: dict  # { "Office": 40, "Cafe": 8, "Home": 12 }
    ai_tips: list[str]


# ─── SAMUDAY (Community) Schemas ────────────────────────────────────────────────
class BusinessOut(BaseModel):
    id: int
    name: str
    category: str
    avg_rating: float
    verified: bool
    location: Optional[str]
    class Config:
        from_attributes = True

class ReviewCreate(BaseModel):
    business_id: int
    rating: float
    text: Optional[str] = None

class ReviewOut(BaseModel):
    id: int
    business_id: int
    rating: float
    text: Optional[str]
    verified: bool
    timestamp: datetime
    class Config:
        from_attributes = True

class EventOut(BaseModel):
    id: int
    title: str
    description: Optional[str]
    location: Optional[str]
    event_date: datetime
    source: Optional[str]
    class Config:
        from_attributes = True

class CommunityFeed(BaseModel):
    top_businesses: list[BusinessOut]
    upcoming_events: list[EventOut]
    ai_recommendation: str
