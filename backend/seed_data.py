"""
Seed script to populate the local SQLite database with mock data
for the Viksarthi prototype demonstration.
"""
from datetime import datetime, timedelta
from database import engine, SessionLocal, Base
from models import Transaction, Budget, TimeEntry, LocalBusiness, Review, LocalEvent

def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Clear existing data
    for model in [Transaction, Budget, TimeEntry, LocalBusiness, Review, LocalEvent]:
        db.query(model).delete()
    db.commit()

    now = datetime.now()

    # ─── VITT: Budgets ──────────────────────────────────────────────────────
    budgets = [
        Budget(category="Cafe", weekly_limit=500, current_spent=1350),
        Budget(category="Food Delivery", weekly_limit=1000, current_spent=1800),
        Budget(category="Groceries", weekly_limit=2000, current_spent=1200),
        Budget(category="Transport", weekly_limit=800, current_spent=450),
        Budget(category="Entertainment", weekly_limit=600, current_spent=200),
    ]
    db.add_all(budgets)

    # ─── VITT: Transactions ─────────────────────────────────────────────────
    transactions = [
        Transaction(merchant="Starbucks", category="Cafe", amount=350, location="MG Road", timestamp=now - timedelta(hours=2), flagged=True, ai_advice="You've visited cafes 4 times this week. Brewing coffee at home could save ₹1200/month."),
        Transaction(merchant="Swiggy", category="Food Delivery", amount=480, location="Home", timestamp=now - timedelta(hours=5), flagged=True, ai_advice="Food delivery spending is 80% over your weekly limit. Consider cooking tonight."),
        Transaction(merchant="BigBasket", category="Groceries", amount=890, location="Online", timestamp=now - timedelta(days=1), flagged=False, ai_advice=None),
        Transaction(merchant="Uber", category="Transport", amount=220, location="Koramangala", timestamp=now - timedelta(days=1, hours=3), flagged=False, ai_advice=None),
        Transaction(merchant="Chai Point", category="Cafe", amount=150, location="Indiranagar", timestamp=now - timedelta(days=2), flagged=True, ai_advice="3rd cafe visit this week. Your Cafe budget is exceeded by ₹850."),
        Transaction(merchant="Zomato", category="Food Delivery", amount=620, location="Home", timestamp=now - timedelta(days=2, hours=6), flagged=True, ai_advice="Consider meal prepping on weekends to cut delivery costs by 60%."),
        Transaction(merchant="DMart", category="Groceries", amount=310, location="HSR Layout", timestamp=now - timedelta(days=3), flagged=False, ai_advice=None),
        Transaction(merchant="BookMyShow", category="Entertainment", amount=200, location="Phoenix Mall", timestamp=now - timedelta(days=4), flagged=False, ai_advice=None),
        Transaction(merchant="Blue Tokai", category="Cafe", amount=450, location="Koramangala", timestamp=now - timedelta(days=5), flagged=True, ai_advice="Premium cafe visits are pulling your budget. A nearby library has free coffee & WiFi."),
        Transaction(merchant="Rapido", category="Transport", amount=120, location="Whitefield", timestamp=now - timedelta(days=5, hours=2), flagged=False, ai_advice=None),
    ]
    db.add_all(transactions)

    # ─── SAMAY: Time Entries ────────────────────────────────────────────────
    time_entries = [
        TimeEntry(context="Office", start_time=now.replace(hour=9, minute=0), end_time=now.replace(hour=18, minute=30), duration_minutes=570, ai_suggestion="Your deep focus window is 10 AM – 12 PM. Block this for uninterrupted work."),
        TimeEntry(context="Cafe", start_time=now.replace(hour=18, minute=45), end_time=now.replace(hour=20, minute=0), duration_minutes=75, ai_suggestion="You spent 75 mins at a cafe after work. A walk in the nearby park is free and more refreshing."),
        TimeEntry(context="Home", start_time=now.replace(hour=20, minute=30), end_time=now.replace(hour=23, minute=0), duration_minutes=150, ai_suggestion=None),
        TimeEntry(context="Gym", start_time=(now - timedelta(days=1)).replace(hour=6, minute=30), end_time=(now - timedelta(days=1)).replace(hour=7, minute=45), duration_minutes=75, ai_suggestion="Great consistency! You've hit the gym 4 times this week."),
        TimeEntry(context="Office", start_time=(now - timedelta(days=1)).replace(hour=9, minute=15), end_time=(now - timedelta(days=1)).replace(hour=19, minute=0), duration_minutes=585, ai_suggestion="You worked 9.75 hours yesterday. Consider leaving by 6 PM for better work-life balance."),
        TimeEntry(context="Commute", start_time=(now - timedelta(days=1)).replace(hour=8, minute=0), end_time=(now - timedelta(days=1)).replace(hour=9, minute=10), duration_minutes=70, ai_suggestion="Your commute averages 70 mins. Leaving 15 mins earlier could reduce it to 45 mins."),
    ]
    db.add_all(time_entries)

    # ─── SAMUDAY: Local Businesses ──────────────────────────────────────────
    businesses = [
        LocalBusiness(name="The Filter Coffee House", category="Cafe", avg_rating=4.6, verified=True, location="Indiranagar"),
        LocalBusiness(name="Farm Fresh Organics", category="Grocery", avg_rating=4.3, verified=True, location="Koramangala"),
        LocalBusiness(name="Masala Library", category="Restaurant", avg_rating=4.8, verified=True, location="MG Road"),
        LocalBusiness(name="QuickBite Express", category="Fast Food", avg_rating=3.2, verified=False, location="HSR Layout"),
        LocalBusiness(name="Green Leaf Pharmacy", category="Health", avg_rating=4.1, verified=True, location="Whitefield"),
    ]
    db.add_all(businesses)

    # ─── SAMUDAY: Reviews ───────────────────────────────────────────────────
    reviews = [
        Review(business_id=1, rating=5.0, text="Best filter coffee in Bangalore!", verified=True, timestamp=now - timedelta(days=2)),
        Review(business_id=1, rating=4.2, text="Great ambiance, slightly pricey.", verified=True, timestamp=now - timedelta(days=5)),
        Review(business_id=3, rating=4.9, text="Incredible fine dining experience.", verified=True, timestamp=now - timedelta(days=1)),
        Review(business_id=4, rating=2.0, text="Food was stale. Avoid.", verified=False, timestamp=now - timedelta(days=3)),
        Review(business_id=2, rating=4.5, text="Fresh veggies, fair prices. Love it.", verified=True, timestamp=now - timedelta(days=4)),
    ]
    db.add_all(reviews)

    # ─── SAMUDAY: Local Events ──────────────────────────────────────────────
    events = [
        LocalEvent(title="Weekend Street Food Festival", description="50+ verified local food vendors at Cubbon Park. Free entry!", location="Cubbon Park", event_date=now + timedelta(days=2), source="Bangalore Mirror"),
        LocalEvent(title="Free Yoga in the Park", description="Community yoga session every Saturday morning. All levels welcome.", location="Lalbagh Gardens", event_date=now + timedelta(days=3), source="Community Board"),
        LocalEvent(title="Local Artisan Market", description="Handmade crafts, organic produce, and live music.", location="Indiranagar", event_date=now + timedelta(days=5), source="WhatsApp Community"),
    ]
    db.add_all(events)

    db.commit()
    db.close()
    print("✅ Viksarthi database seeded successfully!")

if __name__ == "__main__":
    seed()
