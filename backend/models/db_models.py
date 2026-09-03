from sqlalchemy import Column, Integer, String, Float, DateTime, Enum as SAEnum
from database import Base
import enum


class StoreStatus(str, enum.Enum):
    healthy = "healthy"
    warning = "warning"
    critical = "critical"


class StoreModel(Base):
    __tablename__ = "stores"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(200), nullable=False)
    city = Column(String(100), nullable=False)
    revenue = Column(Float, default=0)
    labor_cost = Column(Float, default=0)
    labor_pct = Column(Float, default=0)
    inventory_waste = Column(Float, default=0)
    waste_pct = Column(Float, default=0)
    staffing_hours = Column(Integer, default=0)
    customers = Column(Integer, default=0)
    status = Column(SAEnum(StoreStatus), default=StoreStatus.healthy)
    revenue_trend = Column(String(20), default="0%")
    labor_trend = Column(String(20), default="0%")


class AnomalyType(str, enum.Enum):
    revenue_drop = "revenue_drop"
    labor_efficiency = "labor_efficiency"
    inventory_waste = "inventory_waste"


class AnomalySeverity(str, enum.Enum):
    critical = "critical"
    warning = "warning"
    info = "info"


class AnomalyModel(Base):
    __tablename__ = "anomalies"

    id = Column(Integer, primary_key=True, autoincrement=True)
    anomaly_id = Column(String(20), unique=True, nullable=False)
    type = Column(SAEnum(AnomalyType), nullable=False)
    severity = Column(SAEnum(AnomalySeverity), nullable=False)
    store = Column(String(200), nullable=False)
    message = Column(String(500), nullable=False)
    detail = Column(String(1000), default="")
    timestamp = Column(DateTime, nullable=False)
