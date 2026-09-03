from pydantic import BaseModel
from datetime import datetime


class Anomaly(BaseModel):
    id: str
    type: str
    severity: str
    store: str
    message: str
    detail: str
    timestamp: datetime


class Recommendation(BaseModel):
    id: str
    category: str
    store: str
    action: str
    impact: str
    priority: str


class InsightsResult(BaseModel):
    anomalies: list[Anomaly]
    recommendations: list[Recommendation]
