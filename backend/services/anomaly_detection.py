from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.anomaly import Anomaly, Recommendation
from models.db_models import AnomalyModel
from database import get_session


class AnomalyDetectionService:
    def __init__(self, session: AsyncSession):
        self.session = session

    async def get_anomalies(self) -> list[Anomaly]:
        result = await self.session.execute(
            select(AnomalyModel).order_by(AnomalyModel.timestamp.desc())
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

    async def get_recommendations(self) -> list[Recommendation]:
        return [
            Recommendation(
                id="REC-001",
                category="staffing",
                store="Dallas Uptown",
                action="Reduce weekday staffing by 2 shifts",
                impact="Estimated $1,200/week labor savings",
                priority="high",
            ),
            Recommendation(
                id="REC-002",
                category="inventory",
                store="Fort Worth Stockyards",
                action="Audit cold storage temperature logs",
                impact="Prevent spoilage of high-value proteins",
                priority="medium",
            ),
            Recommendation(
                id="REC-003",
                category="revenue",
                store="Houston Galleria",
                action="Launch local 'Dinner Special' promotion",
                impact="Targeting 15% recovery in dinner traffic",
                priority="high",
            ),
        ]


async def get_anomaly_service(
    session: AsyncSession = Depends(get_session),
) -> AnomalyDetectionService:
    return AnomalyDetectionService(session)
