from fastapi import APIRouter

router = APIRouter()

ANOMALIES = [
    {
        "id": "AN-001",
        "type": "revenue_drop",
        "severity": "critical",
        "store": "Houston Galleria",
        "message": "Store #3 revenue down 18.5% WoW",
        "detail": "Revenue dropped from $116k to $95k. Foot traffic declined by 12% during peak dinner hours.",
        "timestamp": "2026-05-12T09:00:00Z"
    },
    {
        "id": "AN-002",
        "type": "labor_efficiency",
        "severity": "warning",
        "store": "Dallas Uptown",
        "message": "Labor cost exceeds target by 11%",
        "detail": "Current labor cost is 35% of revenue. Target is 31%. Over-staffing detected on Wednesday afternoons.",
        "timestamp": "2026-05-11T14:30:00Z"
    },
    {
        "id": "AN-003",
        "type": "inventory_waste",
        "severity": "warning",
        "store": "Fort Worth Stockyards",
        "message": "Inventory waste spike detected",
        "detail": "Waste increased to 5.5% (Target < 3.0%). Primary category: Fresh Produce and Meat.",
        "timestamp": "2026-05-10T22:15:00Z"
    }
]

RECOMMENDATIONS = [
    {
        "id": "REC-001",
        "category": "staffing",
        "store": "Dallas Uptown",
        "action": "Reduce weekday staffing by 2 shifts",
        "impact": "Estimated $1,200/week labor savings",
        "priority": "high"
    },
    {
        "id": "REC-002",
        "category": "inventory",
        "store": "Fort Worth Stockyards",
        "action": "Audit cold storage temperature logs",
        "impact": "Prevent spoilage of high-value proteins",
        "priority": "medium"
    },
    {
        "id": "REC-003",
        "category": "revenue",
        "store": "Houston Galleria",
        "action": "Launch local 'Dinner Special' promotion",
        "impact": "Targeting 15% recovery in dinner traffic",
        "priority": "high"
    }
]

@router.get("/anomalies")
async def get_anomalies():
    return ANOMALIES

@router.get("/recommendations")
async def get_recommendations():
    return RECOMMENDATIONS
