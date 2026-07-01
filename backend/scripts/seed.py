"""
Seed script — 5 companies, 25 leads with realistic mixed statuses.
Run from the backend/ folder:  python -m app.seed
"""
import asyncio
from datetime import datetime, timezone, timedelta
from app.db.mongo import (
    companies_collection, customers_collection,
    call_logs_collection, analytics_collection
)


COMPANIES = [
    {
        "name": "Meridian Realty Group",
        "prompt_instructions": (
            "You are calling on behalf of Meridian Realty Group, a premium residential "
            "real estate agency specializing in selling luxury family homes in suburban Austin, TX. "
            "Find out if the lead wants to BUY or SELL, their budget, timeline, bedrooms needed, "
            "and whether they'd like a callback from a senior consultant. Be warm and professional."
        ),
    },
    {
        "name": "Skyline Urban Rentals",
        "prompt_instructions": (
            "You are calling on behalf of Skyline Urban Rentals, a premier apartment rental "
            "agency focused on high-rise living in downtown Chicago. Find out if the lead is "
            "searching for a rental, their move-in date, monthly budget, bedrooms needed, "
            "and any special requirements like parking or pet-friendly units."
        ),
    },
    {
        "name": "NovaBuild Commercial",
        "prompt_instructions": (
            "You are calling on behalf of NovaBuild Commercial, a commercial real estate firm "
            "specializing in office spaces and retail units in New York City. Understand the "
            "lead's business type, required square footage, preferred neighborhood, "
            "lease term preference, and budget per sqft. Be highly professional."
        ),
    },
    {
        "name": "Zenith Property Investments",
        "prompt_instructions": (
            "You are calling on behalf of Zenith Property Investments, a real estate investment "
            "advisory firm. Identify if the lead is interested in buy-to-let properties, REITs, "
            "or direct investment, their budget, expected ROI, and risk appetite. "
            "Be knowledgeable and trust-building."
        ),
    },
    {
        "name": "CoastLine Vacation Homes",
        "prompt_instructions": (
            "You are calling on behalf of CoastLine Vacation Homes, a luxury vacation property "
            "agency on the Florida coast. Find out if the lead wants to BUY a vacation property "
            "or RENT for a holiday, their preferred location, dates, group size, and budget. "
            "Be enthusiastic and warm."
        ),
    },
]


def past(days=0, hours=0):
    return datetime.now(timezone.utc) - timedelta(days=days, hours=hours)


def make_leads(company_ids):
    cA, cB, cC, cD, cE = company_ids
    return [
        # ── Meridian Realty Group ──────────────────────────
        {
            "company_id": cA, "name": "Aarav Mehta", "phone_number": "+14155550101",
            "status": "QUALIFIED", "intent": "BUY", "sentiment": "POSITIVE",
            "lead_score": 87, "confidence": 92,
            "budget": "$650k-$750k", "timeline": "Within 2 months",
            "bedrooms": "4", "property_type": "Single-family home",
            "location_preference": "Northwest Austin suburbs",
            "pain_points": ["Current house too small for growing family"],
            "objections": ["Wants to compare 2-3 more listings"],
            "summary": "Strong buyer actively looking for 4BR home in NW Austin with clear budget.",
            "crm_notes": "Aarav is pre-approved for mortgage. High intent. Schedule viewing ASAP.",
            "follow_up": "Book property viewing within 48 hours.",
            "last_called": past(1), "call_duration": 187,
        },
        {
            "company_id": cA, "name": "Sara Khan", "phone_number": "+14155550102",
            "status": "QUALIFIED", "intent": "SELL", "sentiment": "POSITIVE",
            "lead_score": 79, "confidence": 85,
            "budget": "Expecting $520k", "timeline": "3-4 months",
            "bedrooms": "3", "property_type": "Townhouse",
            "location_preference": "Cedar Park",
            "pain_points": ["Relocating for job", "Needs quick sale"],
            "objections": ["Concerned about current market conditions"],
            "summary": "Motivated seller relocating for work, needs sale within 4 months.",
            "crm_notes": "Sara is highly motivated. Send market comp analysis and staging advice.",
            "follow_up": "Send market comparative analysis within 24 hours.",
            "last_called": past(2), "call_duration": 142,
        },
        {
            "company_id": cA, "name": "Vikram Singh", "phone_number": "+14155550103",
            "status": "NEEDS_REVIEW", "intent": "UNDECIDED", "sentiment": "NEUTRAL",
            "lead_score": 48, "confidence": 55,
            "budget": "Around $400k", "timeline": "Not sure yet",
            "summary": "Lead was uncertain, deciding between buying and continuing to rent.",
            "crm_notes": "Vikram seemed interested but non-committal. Needs nurturing.",
            "follow_up": "Human agent to call and understand hesitation.",
            "last_called": past(1), "call_duration": 98,
        },
        {
            "company_id": cA, "name": "Priya Nair", "phone_number": "+14155550104",
            "status": "NOT_INTERESTED", "intent": "NONE", "sentiment": "NEGATIVE",
            "lead_score": 8, "confidence": 96,
            "summary": "Lead confirmed they already purchased a property last month.",
            "crm_notes": "Priya is off market. Remove from active campaign.",
            "follow_up": "Mark closed. Re-engage in 2 years.",
            "last_called": past(3), "call_duration": 45,
        },
        {
            "company_id": cA, "name": "Rohan Sharma", "phone_number": "+14155550105",
            "status": "PENDING",
        },

        # ── Skyline Urban Rentals ──────────────────────────
        {
            "company_id": cB, "name": "Emily Chen", "phone_number": "+14155550106",
            "status": "QUALIFIED", "intent": "RENT", "sentiment": "POSITIVE",
            "lead_score": 91, "confidence": 94,
            "budget": "$3,200/month", "timeline": "Move in by Feb 1",
            "bedrooms": "2", "property_type": "High-rise apartment",
            "location_preference": "River North or Gold Coast",
            "pain_points": ["Current lease ending", "Needs fast move-in"],
            "objections": ["Wants in-unit laundry"],
            "summary": "High-intent renter needing 2BR in premium Chicago neighborhood by Feb.",
            "crm_notes": "Emily is ready to sign. Prioritise River North units immediately.",
            "follow_up": "Send available 2BR River North listings today.",
            "last_called": past(0, 6), "call_duration": 203,
        },
        {
            "company_id": cB, "name": "James Carter", "phone_number": "+14155550107",
            "status": "QUALIFIED", "intent": "RENT", "sentiment": "POSITIVE",
            "lead_score": 74, "confidence": 81,
            "budget": "$2,800/month", "timeline": "Within 6 weeks",
            "bedrooms": "1", "property_type": "Studio or 1BR",
            "location_preference": "Wicker Park",
            "pain_points": ["Working remotely, wants home office space"],
            "objections": ["Price sensitivity above $3k"],
            "summary": "Remote worker seeking 1BR with office space in Wicker Park.",
            "crm_notes": "Budget-conscious but qualified. Focus on co-working friendly units.",
            "follow_up": "Share Wicker Park 1BR listings under $2,800 with den or office nook.",
            "last_called": past(1), "call_duration": 156,
        },
        {
            "company_id": cB, "name": "Aisha Patel", "phone_number": "+14155550108",
            "status": "CALL_INITIATED", "last_called": past(0, 0),
        },
        {
            "company_id": cB, "name": "Marcus Williams", "phone_number": "+14155550109",
            "status": "PENDING",
        },
        {
            "company_id": cB, "name": "Sophia Reyes", "phone_number": "+14155550110",
            "status": "FAILED",
            "summary": "Call failed — number unreachable after 3 attempts.",
            "follow_up": "Verify phone number and retry.",
            "last_called": past(2),
        },

        # ── NovaBuild Commercial ───────────────────────────
        {
            "company_id": cC, "name": "David Kim", "phone_number": "+14155550111",
            "status": "QUALIFIED", "intent": "RENT", "sentiment": "POSITIVE",
            "lead_score": 83, "confidence": 88,
            "budget": "$45/sqft/year", "timeline": "Q2 2025",
            "property_type": "Office space",
            "location_preference": "Midtown Manhattan",
            "pain_points": ["Current lease expiring", "Team expanding to 40 people"],
            "objections": ["Needs flexible 2-3 year lease terms"],
            "summary": "Tech startup seeking 3,500-5,000 sqft flexible office in Midtown for Q2.",
            "crm_notes": "David is a decision-maker. High-value lead. Escalate to senior broker.",
            "follow_up": "Schedule in-person Midtown tour with senior commercial broker.",
            "last_called": past(0, 12), "call_duration": 241,
        },
        {
            "company_id": cC, "name": "Rachel Thompson", "phone_number": "+14155550112",
            "status": "QUALIFIED", "intent": "BUY", "sentiment": "POSITIVE",
            "lead_score": 95, "confidence": 91,
            "budget": "$2.4M-$3M", "timeline": "Within 6 months",
            "property_type": "Retail unit",
            "location_preference": "SoHo or Tribeca",
            "pain_points": ["Current retail lease tripling on renewal"],
            "objections": [],
            "summary": "Retail brand owner looking to buy flagship store in SoHo or Tribeca.",
            "crm_notes": "Rachel has financing in place. Priority lead. Assign dedicated agent.",
            "follow_up": "Arrange private viewing of SoHo retail units this week.",
            "last_called": past(1), "call_duration": 198,
        },
        {
            "company_id": cC, "name": "Omar Hassan", "phone_number": "+14155550113",
            "status": "NOT_INTERESTED", "intent": "NONE", "sentiment": "NEGATIVE",
            "lead_score": 12, "confidence": 90,
            "summary": "Lead is locked into a 5-year lease and not open to moving.",
            "crm_notes": "Not in market. Add to mailing list for market updates.",
            "follow_up": "Set 18-month follow-up reminder.",
            "last_called": past(4), "call_duration": 67,
        },
        {
            "company_id": cC, "name": "Jessica Wu", "phone_number": "+14155550114",
            "status": "PENDING",
        },
        {
            "company_id": cC, "name": "Nathan Brooks", "phone_number": "+14155550115",
            "status": "NEEDS_REVIEW", "intent": "UNDECIDED", "sentiment": "NEUTRAL",
            "lead_score": 52, "confidence": 61,
            "summary": "Lead showed interest but gave conflicting signals on timeline and budget.",
            "crm_notes": "Nathan said maybe next year but also asked for listings.",
            "follow_up": "Senior agent to personally follow up and build relationship.",
            "last_called": past(2), "call_duration": 121,
        },

        # ── Zenith Property Investments ────────────────────
        {
            "company_id": cD, "name": "Lisa Park", "phone_number": "+14155550116",
            "status": "QUALIFIED", "intent": "BUY", "sentiment": "POSITIVE",
            "lead_score": 88, "confidence": 89,
            "budget": "$800k-$1.2M", "timeline": "Within 3 months",
            "property_type": "Buy-to-let residential",
            "location_preference": "London Zones 2-3",
            "pain_points": ["Diversifying from stock market", "Wants passive income"],
            "objections": ["Concerned about rental yield calculations"],
            "summary": "High-net-worth investor seeking buy-to-let for passive income.",
            "crm_notes": "Lisa is a serious investor. Send ROI and rental yield comparison.",
            "follow_up": "Send curated buy-to-let portfolio with yield projections.",
            "last_called": past(0, 8), "call_duration": 215,
        },
        {
            "company_id": cD, "name": "Carlos Mendez", "phone_number": "+14155550117",
            "status": "QUALIFIED", "intent": "BUY", "sentiment": "POSITIVE",
            "lead_score": 76, "confidence": 83,
            "budget": "$500k-$700k", "timeline": "6-12 months",
            "property_type": "REIT or direct property",
            "pain_points": ["First-time investor", "Risk-averse"],
            "objections": ["Wants guaranteed income", "Worried about vacancy periods"],
            "summary": "First-time investor interested in low-risk buy-to-let or REIT options.",
            "crm_notes": "Carlos needs education. Assign to investor education track.",
            "follow_up": "Send beginner investor guide and webinar invite.",
            "last_called": past(3), "call_duration": 178,
        },
        {
            "company_id": cD, "name": "Neha Kapoor", "phone_number": "+14155550118",
            "status": "CALL_INITIATED", "last_called": past(0, 1),
        },
        {
            "company_id": cD, "name": "Tom Bradley", "phone_number": "+14155550119",
            "status": "PENDING",
        },
        {
            "company_id": cD, "name": "Mei Lin", "phone_number": "+14155550120",
            "status": "NOT_INTERESTED", "intent": "NONE", "sentiment": "NEUTRAL",
            "lead_score": 20, "confidence": 85,
            "summary": "Lead recently inherited property and not looking to invest further.",
            "crm_notes": "Not in market currently.",
            "follow_up": "Re-engage in 12 months.",
            "last_called": past(5), "call_duration": 89,
        },

        # ── CoastLine Vacation Homes ───────────────────────
        {
            "company_id": cE, "name": "Amanda Foster", "phone_number": "+14155550121",
            "status": "QUALIFIED", "intent": "BUY", "sentiment": "POSITIVE",
            "lead_score": 93, "confidence": 95,
            "budget": "$1.1M-$1.5M", "timeline": "Before summer 2025",
            "bedrooms": "5", "property_type": "Beachfront villa",
            "location_preference": "Naples or Marco Island, FL",
            "pain_points": ["Renting vacation homes is expensive long-term"],
            "objections": ["HOA fees concern"],
            "summary": "Ready buyer seeking premium beachfront villa in South Florida before summer.",
            "crm_notes": "Amanda is pre-approved. Highest-priority lead in the pipeline.",
            "follow_up": "Schedule private Naples beachfront tour this weekend.",
            "last_called": past(0, 3), "call_duration": 268,
        },
        {
            "company_id": cE, "name": "Steve Morgan", "phone_number": "+14155550122",
            "status": "QUALIFIED", "intent": "RENT", "sentiment": "POSITIVE",
            "lead_score": 71, "confidence": 79,
            "budget": "$8,000/week", "timeline": "March 15 - April 5",
            "bedrooms": "4", "property_type": "Vacation rental",
            "location_preference": "Clearwater Beach",
            "pain_points": ["Needs pet-friendly home for large family trip"],
            "objections": ["Must have private pool"],
            "summary": "Family vacation renter looking for large pet-friendly home with pool.",
            "crm_notes": "Steve booking for 3-week family vacation. Needs pet-friendly and pool.",
            "follow_up": "Send pet-friendly Clearwater pool homes available March-April.",
            "last_called": past(1), "call_duration": 134,
        },
        {
            "company_id": cE, "name": "Grace Okonkwo", "phone_number": "+14155550123",
            "status": "NEEDS_REVIEW", "intent": "BUY", "sentiment": "POSITIVE",
            "lead_score": 61, "confidence": 58,
            "budget": "Vague - around a million", "timeline": "Unclear",
            "summary": "Interested buyer but very vague on budget and timeline.",
            "crm_notes": "Grace seems interested but responses were inconsistent.",
            "follow_up": "Senior agent to call and qualify budget and timeline precisely.",
            "last_called": past(2), "call_duration": 112,
        },
        {
            "company_id": cE, "name": "Tyler Nguyen", "phone_number": "+14155550124",
            "status": "PENDING",
        },
        {
            "company_id": cE, "name": "Isabella Cruz", "phone_number": "+14155550125",
            "status": "PENDING",
        },
    ]


async def seed():
    print("Clearing existing data...")
    await companies_collection.delete_many({})
    await customers_collection.delete_many({})
    await call_logs_collection.delete_many({})
    await analytics_collection.delete_many({})

    print("Inserting companies...")
    company_ids = []
    for co in COMPANIES:
        result = await companies_collection.insert_one({"name": co["name"], "prompt_instructions": co["prompt_instructions"]})
        company_ids.append(str(result.inserted_id))
        print(f"  + {co['name']}")

    print("\nInserting leads...")
    leads = make_leads(company_ids)
    now = datetime.now(timezone.utc)
    for lead in leads:
        doc = {k: v for k, v in lead.items() if v is not None}
        doc.setdefault("updated_at", now)
        await customers_collection.insert_one(doc)
        print(f"  + {lead['name']} ({lead['status']})")

    print(f"\nDone. {len(COMPANIES)} companies, {len(leads)} leads seeded.")


if __name__ == "__main__":
    import os
    from dotenv import load_dotenv
    load_dotenv()
    asyncio.run(seed())