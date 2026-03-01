"""
VITT (Finance) API Routes
Handles UPI transactions, budget tracking, and spending insights.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models import Transaction, Budget
from schemas import TransactionCreate, TransactionOut, BudgetOut, SpendingSummary

router = APIRouter(prefix="/vitt", tags=["VITT (Finance)"])


@router.get("/transactions", response_model=list[TransactionOut])
def get_transactions(db: Session = Depends(get_db)):
    return db.query(Transaction).order_by(Transaction.timestamp.desc()).all()


@router.get("/flagged", response_model=list[TransactionOut])
def get_flagged_transactions(db: Session = Depends(get_db)):
    return db.query(Transaction).filter(Transaction.flagged == True).order_by(Transaction.timestamp.desc()).all()


@router.get("/budgets", response_model=list[BudgetOut])
def get_budgets(db: Session = Depends(get_db)):
    return db.query(Budget).all()


@router.get("/summary", response_model=SpendingSummary)
def get_spending_summary(db: Session = Depends(get_db)):
    transactions = db.query(Transaction).all()
    total = sum(t.amount for t in transactions)
    flagged = sum(1 for t in transactions if t.flagged)

    categories = {}
    for t in transactions:
        categories[t.category] = categories.get(t.category, 0) + t.amount

    budgets = db.query(Budget).all()
    insights = []
    for b in budgets:
        if b.current_spent > b.weekly_limit:
            overshoot = b.current_spent - b.weekly_limit
            pct = round((overshoot / b.weekly_limit) * 100)
            insights.append(f"⚠️ {b.category}: ₹{overshoot:.0f} over limit ({pct}% exceeded)")
        elif b.current_spent > b.weekly_limit * 0.8:
            insights.append(f"⚡ {b.category}: Approaching limit – ₹{b.weekly_limit - b.current_spent:.0f} remaining")

    if not insights:
        insights.append("✅ All spending within healthy limits this week!")

    return SpendingSummary(
        total_spent=total,
        total_flagged=flagged,
        categories=categories,
        ai_insights=insights,
    )
