from fastapi import APIRouter

router = APIRouter()

WEEKLY_REPORT = {
    "week_ending": "2026-05-12",
    "summary": {
        "total_revenue": 642000,
        "revenue_trend": "+2.4%",
        "avg_labor_pct": 31.0,
        "labor_trend": "-0.5%",
        "avg_waste_pct": 3.16,
        "waste_trend": "+0.4%"
    },
    "top_performers": [
        {"name": "San Antonio Riverwalk", "growth": "+8.1%"},
        {"name": "Austin Downtown", "growth": "+4.2%"}
    ],
    "major_issues": [
        "Revenue crisis at Houston Galleria (-18.5%)",
        "Inventory management failure at Fort Worth",
        "Persistent labor inefficiency in Dallas"
    ],
    "historical_data": [
        {"week": "Apr 14", "revenue": 610000, "labor": 32.1, "waste": 2.8},
        {"week": "Apr 21", "revenue": 625000, "labor": 31.8, "waste": 2.9},
        {"week": "Apr 28", "revenue": 638000, "labor": 31.2, "waste": 3.0},
        {"week": "May 05", "revenue": 627000, "labor": 31.5, "waste": 2.7},
        {"week": "May 12", "revenue": 642000, "labor": 31.0, "waste": 3.16}
    ]
}

@router.get("/weekly")
async def get_weekly_report():
    return WEEKLY_REPORT
