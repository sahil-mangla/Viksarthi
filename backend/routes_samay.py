"""
SAMAY (Time) API Routes
Handles time tracking, schedule analysis, and work-life balance tips.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import TimeEntry
from schemas import TimeEntryOut, ScheduleSummary

router = APIRouter(prefix="/samay", tags=["SAMAY (Time)"])


@router.get("/entries", response_model=list[TimeEntryOut])
def get_time_entries(db: Session = Depends(get_db)):
    return db.query(TimeEntry).order_by(TimeEntry.start_time.desc()).all()


@router.get("/summary", response_model=ScheduleSummary)
def get_schedule_summary(db: Session = Depends(get_db)):
    entries = db.query(TimeEntry).all()

    total_minutes = sum(e.duration_minutes or 0 for e in entries)
    total_hours = round(total_minutes / 60, 1)

    breakdown = {}
    for e in entries:
        breakdown[e.context] = round(breakdown.get(e.context, 0) + (e.duration_minutes or 0) / 60, 1)

    tips = []
    if breakdown.get("Office", 0) > 9:
        tips.append("🏢 You averaged 9+ hours at the office. Try to cap at 8 hours for better balance.")
    if breakdown.get("Cafe", 0) > 1:
        tips.append(f"☕ {breakdown['Cafe']} hours at cafes. Consider a library or free co-working space nearby.")
    if breakdown.get("Commute", 0) > 1:
        tips.append(f"🚗 {breakdown['Commute']} hours commuting. Leaving 15 min earlier can cut this by 35%.")
    if breakdown.get("Gym", 0) > 0:
        tips.append("💪 Great job staying active! Consistency is key.")
    if not tips:
        tips.append("✅ Your schedule looks balanced. Keep it up!")

    return ScheduleSummary(
        total_hours_tracked=total_hours,
        context_breakdown=breakdown,
        ai_tips=tips,
    )
