from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.anomaly import Anomaly
from models.db_models import AnomalyModel, AnomalyType
from database import get_session


class StaffingAnalysisService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_labor_anomalies(self) -> list[Anomaly]:
        result = await self.session.execute(
            select(AnomalyModel)
            .where(AnomalyModel.type == AnomalyType.labor_efficiency)
            .order_by(AnomalyModel.timestamp.desc())
        )
        rows = result.scalars().all()
        return [
            Anomaly(
                id=row.anomaly_id,
                type=row.type.value,
                severity=row.severity.value,
                store=row.store,
                message=row.message,
                detail=row.detail,
                timestamp=row.timestamp,
            )
            for row in rows
        ]

    async def analyze_staffing_efficiency(self, store_id: int | None = None) -> dict:
        return {
            "store_id": store_id,
            "efficiency_score": 0.74,
            "recommendations": [
                "Reduce weekday staffing by 2 shifts",
                "Consolidate prep-time windows",
            ],
        }


async def get_staffing_service(
    session: AsyncSession = Depends(get_session),
) -> StaffingAnalysisService:
    return StaffingAnalysisService(session)
