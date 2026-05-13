from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import stores, insights, reports

app = FastAPI(title="Ops Intelligence API")

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(stores.router, prefix="/api/stores", tags=["Stores"])
app.include_router(insights.router, prefix="/api/insights", tags=["Insights"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])

@app.get("/")
async def root():
    return {"message": "Ops Intelligence API is running", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    print("\n🚀 Ops Intelligence API starting...")
    print("👉 Access the API at: http://localhost:8000")
    print("👉 Swagger UI docs: http://localhost:8000/docs\n")
    uvicorn.run(app, host="0.0.0.0", port=8000)
