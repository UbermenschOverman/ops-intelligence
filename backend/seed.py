"""Seed database with initial data."""

import asyncio
from datetime import datetime, timezone
from database import async_session, init_db
from models.db_models import StoreModel, AnomalyModel, StoreStatus, AnomalyType, AnomalySeverity


async def seed():
    await init_db()
    async with async_session() as session:
        from sqlalchemy import delete
        await session.execute(delete(AnomalyModel))
        await session.execute(delete(StoreModel))
        stores = [
            StoreModel(
                id=1, name="Austin Downtown", city="Austin",
                revenue=145000, labor_cost=42050, labor_pct=29.0,
                inventory_waste=4200, waste_pct=2.9, staffing_hours=1200,
                customers=8500, status=StoreStatus.healthy,
                revenue_trend="+4.2%", labor_trend="-1.1%",
            ),
            StoreModel(
                id=2, name="Dallas Uptown", city="Dallas",
                revenue=128000, labor_cost=44800, labor_pct=35.0,
                inventory_waste=3100, waste_pct=2.4, staffing_hours=1450,
                customers=7200, status=StoreStatus.warning,
                revenue_trend="-2.1%", labor_trend="+5.4%",
            ),
            StoreModel(
                id=3, name="Houston Galleria", city="Houston",
                revenue=95000, labor_cost=31350, labor_pct=33.0,
                inventory_waste=2850, waste_pct=3.0, staffing_hours=980,
                customers=5100, status=StoreStatus.critical,
                revenue_trend="-18.5%", labor_trend="+2.0%",
            ),
            StoreModel(
                id=4, name="San Antonio Riverwalk", city="San Antonio",
                revenue=162000, labor_cost=43740, labor_pct=27.0,
                inventory_waste=3240, waste_pct=2.0, staffing_hours=1300,
                customers=9800, status=StoreStatus.healthy,
                revenue_trend="+8.1%", labor_trend="-3.2%",
            ),
            StoreModel(
                id=5, name="Fort Worth Stockyards", city="Fort Worth",
                revenue=112000, labor_cost=34720, labor_pct=31.0,
                inventory_waste=6160, waste_pct=5.5, staffing_hours=1050,
                customers=6400, status=StoreStatus.warning,
                revenue_trend="+1.5%", labor_trend="+0.5%",
            ),
        ]
        anomalies = [
            AnomalyModel(
                anomaly_id="AN-001", type=AnomalyType.revenue_drop,
                severity=AnomalySeverity.critical, store="Houston Galleria",
                message="Store #3 revenue down 18.5% WoW",
                detail="Revenue dropped from $116k to $95k. Foot traffic declined by 12% during peak dinner hours.",
                timestamp=datetime(2026, 5, 12, 9, 0, 0, tzinfo=timezone.utc),
            ),
            AnomalyModel(
                anomaly_id="AN-002", type=AnomalyType.labor_efficiency,
                severity=AnomalySeverity.warning, store="Dallas Uptown",
                message="Labor cost exceeds target by 11%",
                detail="Current labor cost is 35% of revenue. Target is 31%. Over-staffing detected on Wednesday afternoons.",
                timestamp=datetime(2026, 5, 11, 14, 30, 0, tzinfo=timezone.utc),
            ),
            AnomalyModel(
                anomaly_id="AN-003", type=AnomalyType.inventory_waste,
                severity=AnomalySeverity.warning, store="Fort Worth Stockyards",
                message="Inventory waste spike detected",
                detail="Waste increased to 5.5% (Target < 3.0%). Primary category: Fresh Produce and Meat.",
                timestamp=datetime(2026, 5, 10, 22, 15, 0, tzinfo=timezone.utc),
            ),
        ]

        for store in stores:
            session.add(store)
        for anom in anomalies:
            session.add(anom)

        await session.commit()
        print("Database seeded successfully!")


if __name__ == "__main__":
    asyncio.run(seed())
