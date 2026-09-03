from fastapi import APIRouter, Depends
from models.anomaly import Anomaly, Recommendation
from services.anomaly_detection import AnomalyDetectionService, get_anomaly_service

router = APIRouter(tags=["Insights"])


@router.get("/anomalies", response_model=list[Anomaly])
async def get_anomalies(
    service: AnomalyDetectionService = Depends(get_anomaly_service),
):
    return await service.get_anomalies()


@router.get("/recommendations", response_model=list[Recommendation])
async def get_recommendations(
    service: AnomalyDetectionService = Depends(get_anomaly_service),
):
    return await service.get_recommendations()
