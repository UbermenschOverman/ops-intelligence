from pydantic import BaseModel


class ReportSummary(BaseModel):
    total_revenue: float
    revenue_trend: str
    avg_labor_pct: float
    labor_trend: str
    avg_waste_pct: float
    waste_trend: str


class HistoricalData(BaseModel):
    week: str
    revenue: float
    labor: float
    waste: float


class TopPerformer(BaseModel):
    name: str
    growth: str


class WeeklyReport(BaseModel):
    week_ending: str
    summary: ReportSummary
    top_performers: list[TopPerformer]
    major_issues: list[str]
    historical_data: list[HistoricalData]
