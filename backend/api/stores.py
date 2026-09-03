from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from models.store import Store
from models.db_models import StoreModel
from database import get_session

router = APIRouter(tags=["Stores"])


async def get_store_list(session: AsyncSession = Depends(get_session)) -> list[Store]:
    result = await session.execute(select(StoreModel).order_by(StoreModel.id))
    rows = result.scalars().all()
    return [
        Store(
            id=row.id,
            name=row.name,
            city=row.city,
            revenue=row.revenue,
            labor_cost=row.labor_cost,
            labor_pct=row.labor_pct,
            inventory_waste=row.inventory_waste,
            waste_pct=row.waste_pct,
            staffing_hours=row.staffing_hours,
            customers=row.customers,
            status=row.status.value,
            trends={"revenue": row.revenue_trend, "labor": row.labor_trend},
        )
        for row in rows
    ]


@router.get("", response_model=list[Store])
async def get_stores(stores: list[Store] = Depends(get_store_list)):
    return stores


@router.get("/{store_id}", response_model=Store | None)
async def get_store(
    store_id: int,
    stores: list[Store] = Depends(get_store_list),
):
    return next((s for s in stores if s.id == store_id), None)
