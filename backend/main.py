from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from api import stores, insights, reports
from config import settings
from database import init_db
from utils.error_handlers import AppException, app_exception_handler, global_exception_handler


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


app = FastAPI(title=settings.app_name, version=settings.app_version, lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(AppException, app_exception_handler)
app.add_exception_handler(Exception, global_exception_handler)

app.include_router(stores.router, prefix=f"{settings.api_prefix}/stores")
app.include_router(insights.router, prefix=f"{settings.api_prefix}/insights")
app.include_router(reports.router, prefix=f"{settings.api_prefix}/reports")


@app.get(f"{settings.api_prefix}/health")
async def health():
    return {"status": "ok", "version": settings.app_version}


static_dir = Path(__file__).parent.parent / "frontend" / "dist"
if static_dir.exists():
    app.mount("/", StaticFiles(directory=str(static_dir), html=True), name="static")


if __name__ == "__main__":
    import uvicorn
    print(f"\n{settings.app_name} starting...")
    print(f"API: http://localhost:8000{settings.api_prefix}")
    print(f"Docs: http://localhost:8000/docs\n")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=settings.debug)
