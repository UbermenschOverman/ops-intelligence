from fastapi import APIRouter
from typing import List, Dict

router = APIRouter()

# Mock Store Data
STORES = [
    {
        "id": 1,
        "name": "Austin Downtown",
        "city": "Austin",
        "revenue": 145000,
        "labor_cost": 42050,
        "labor_pct": 29.0,
        "inventory_waste": 4200,
        "waste_pct": 2.9,
        "staffing_hours": 1200,
        "customers": 8500,
        "status": "healthy",
        "trends": {
            "revenue": "+4.2%",
            "labor": "-1.1%"
        }
    },
    {
        "id": 2,
        "name": "Dallas Uptown",
        "city": "Dallas",
        "revenue": 128000,
        "labor_cost": 44800,
        "labor_pct": 35.0, # High labor
        "inventory_waste": 3100,
        "waste_pct": 2.4,
        "staffing_hours": 1450, # Inefficient staffing
        "customers": 7200,
        "status": "warning",
        "trends": {
            "revenue": "-2.1%",
            "labor": "+5.4%"
        }
    },
    {
        "id": 3,
        "name": "Houston Galleria",
        "city": "Houston",
        "revenue": 95000, # Revenue down
        "labor_cost": 31350,
        "labor_pct": 33.0,
        "inventory_waste": 2850,
        "waste_pct": 3.0,
        "staffing_hours": 980,
        "customers": 5100,
        "status": "critical",
        "trends": {
            "revenue": "-18.5%",
            "labor": "+2.0%"
        }
    },
    {
        "id": 4,
        "name": "San Antonio Riverwalk",
        "city": "San Antonio",
        "revenue": 162000,
        "labor_cost": 43740,
        "labor_pct": 27.0,
        "inventory_waste": 3240,
        "waste_pct": 2.0,
        "staffing_hours": 1300,
        "customers": 9800,
        "status": "healthy",
        "trends": {
            "revenue": "+8.1%",
            "labor": "-3.2%"
        }
    },
    {
        "id": 5,
        "name": "Fort Worth Stockyards",
        "city": "Fort Worth",
        "revenue": 112000,
        "labor_cost": 34720,
        "labor_pct": 31.0,
        "inventory_waste": 6160, # High waste
        "waste_pct": 5.5,
        "staffing_hours": 1050,
        "customers": 6400,
        "status": "warning",
        "trends": {
            "revenue": "+1.5%",
            "labor": "+0.5%"
        }
    }
]

@router.get("/")
async def get_stores():
    return STORES

@router.get("/{store_id}")
async def get_store(store_id: int):
    store = next((s for s in STORES if s["id"] == store_id), None)
    return store
