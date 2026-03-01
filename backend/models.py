from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, Text
from sqlalchemy.sql import func
from database import Base


# ─── VITT (Finance) Models ─────────────────────────────────────────────────────
class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    merchant = Column(String, nullable=False)
    category = Column(String, nullable=False)  # e.g., "Food Delivery", "Groceries", "Cafe"
    amount = Column(Float, nullable=False)
    location = Column(String, nullable=True)
    timestamp = Column(DateTime, server_default=func.now())
    flagged = Column(Boolean, default=False)
    ai_advice = Column(Text, nullable=True)


class Budget(Base):
    __tablename__ = "budgets"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String, unique=True, nullable=False)
    weekly_limit = Column(Float, nullable=False)
    current_spent = Column(Float, default=0.0)


# ─── SAMAY (Time) Models ───────────────────────────────────────────────────────
class TimeEntry(Base):
    __tablename__ = "time_entries"

    id = Column(Integer, primary_key=True, index=True)
    context = Column(String, nullable=False)  # e.g., "Office", "Home", "Cafe", "Gym"
    start_time = Column(DateTime, nullable=False)
    end_time = Column(DateTime, nullable=True)
    duration_minutes = Column(Float, nullable=True)
    ai_suggestion = Column(Text, nullable=True)


# ─── SAMUDAY (Community) Models ────────────────────────────────────────────────
class LocalBusiness(Base):
    __tablename__ = "local_businesses"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)  # e.g., "Cafe", "Restaurant", "Grocery"
    avg_rating = Column(Float, default=0.0)
    verified = Column(Boolean, default=False)
    location = Column(String, nullable=True)


class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    business_id = Column(Integer, nullable=False)
    rating = Column(Float, nullable=False)
    text = Column(Text, nullable=True)
    verified = Column(Boolean, default=False)
    timestamp = Column(DateTime, server_default=func.now())


class LocalEvent(Base):
    __tablename__ = "local_events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    location = Column(String, nullable=True)
    event_date = Column(DateTime, nullable=False)
    source = Column(String, nullable=True)  # e.g., "Local Newspaper", "Community Board"
