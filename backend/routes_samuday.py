"""
SAMUDAY (Community) API Routes
Handles local businesses, verified reviews, events, and community feed.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import LocalBusiness, Review, LocalEvent
from schemas import BusinessOut, ReviewOut, EventOut, CommunityFeed

router = APIRouter(prefix="/samuday", tags=["SAMUDAY (Community)"])


@router.get("/businesses", response_model=list[BusinessOut])
def get_businesses(db: Session = Depends(get_db)):
    return db.query(LocalBusiness).order_by(LocalBusiness.avg_rating.desc()).all()


@router.get("/businesses/verified", response_model=list[BusinessOut])
def get_verified_businesses(db: Session = Depends(get_db)):
    return db.query(LocalBusiness).filter(LocalBusiness.verified == True).order_by(LocalBusiness.avg_rating.desc()).all()


@router.get("/reviews/{business_id}", response_model=list[ReviewOut])
def get_reviews(business_id: int, db: Session = Depends(get_db)):
    return db.query(Review).filter(Review.business_id == business_id).order_by(Review.timestamp.desc()).all()


@router.get("/events", response_model=list[EventOut])
def get_events(db: Session = Depends(get_db)):
    return db.query(LocalEvent).order_by(LocalEvent.event_date.asc()).all()


@router.get("/feed", response_model=CommunityFeed)
def get_community_feed(db: Session = Depends(get_db)):
    top_biz = db.query(LocalBusiness).filter(LocalBusiness.verified == True).order_by(LocalBusiness.avg_rating.desc()).limit(3).all()
    events = db.query(LocalEvent).order_by(LocalEvent.event_date.asc()).limit(3).all()

    # Generate a contextual AI recommendation
    if events:
        rec = f"🎯 This weekend, check out \"{events[0].title}\" at {events[0].location}. "
        if top_biz:
            rec += f"Afterwards, try {top_biz[0].name} ({top_biz[0].avg_rating}★ verified) nearby!"
    elif top_biz:
        rec = f"🌟 Locals love {top_biz[0].name} – rated {top_biz[0].avg_rating}★ with verified reviews."
    else:
        rec = "Explore your neighborhood – great things are happening around you!"

    return CommunityFeed(
        top_businesses=top_biz,
        upcoming_events=events,
        ai_recommendation=rec,
    )
