from pydantic import BaseModel


class StoreTrends(BaseModel):
    revenue: str
    labor: str


class Store(BaseModel):
    id: int
    name: str
    city: str
    revenue: float
    labor_cost: float
    labor_pct: float
    inventory_waste: float
    waste_pct: float
    staffing_hours: int
    customers: int
    status: str
    trends: StoreTrends


class StoreSummary(BaseModel):
    total_locations: int
    total_revenue: float
    avg_labor_pct: float
    avg_waste_pct: float
    total_customers: int
