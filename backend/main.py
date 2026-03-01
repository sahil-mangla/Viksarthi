from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routes_vitt import router as vitt_router
from routes_samay import router as samay_router
from routes_samuday import router as samuday_router
import uvicorn

# Create all tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Viksarthi Edge Backend",
    description="Privacy-first, AMD-powered local AI engine for SAMUDAY, VITT, and SAMAY modules.",
    version="1.0.0",
)

# Enable CORS for the Next.js local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register module routers
app.include_router(vitt_router)
app.include_router(samay_router)
app.include_router(samuday_router)


@app.get("/")
def read_root():
    return {
        "app": "Viksarthi",
        "tagline": "Your Conscious Living Companion",
        "modules": ["SAMUDAY (Community)", "VITT (Finance)", "SAMAY (Time)"],
        "engine": "AMD XDNA NPU (On-Device AI)",
        "status": "running",
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
