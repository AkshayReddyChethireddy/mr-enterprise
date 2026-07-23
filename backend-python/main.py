import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/enterprise_db")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class MetricDB(Base):
    __tablename__ = "metrics"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    value = Column(Float)
    status = Column(String)

# Create tables if they don't exist
Base.metadata.create_all(bind=engine)

app = FastAPI(title="MR Enterprise API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class MetricModel(BaseModel):
    id: int
    title: str
    value: float
    status: str

    class Config:
        from_attributes = True

@app.get("/api/v1/metrics", response_model=list[MetricModel])
def get_metrics():
    db = SessionLocal()
    metrics = db.query(MetricDB).all()
    # Fallback default data if table is empty
    if not metrics:
        default_metrics = [
            MetricDB(id=1, title="System Uptime", value=99.98, status="optimal"),
            MetricDB(id=2, title="Active API Requests", value=1420.0, status="normal"),
            MetricDB(id=3, title="Cross-Platform Latency", value=24.5, status="optimal")
        ]
        db.add_all(default_metrics)
        db.commit()
        metrics = db.query(MetricDB).all()
    db.close()
    return metrics

class TrafficData(BaseModel):
    name: str
    requests: int
    errors: int

@app.get("/api/v1/analytics/traffic", response_model=list[TrafficData])
def get_traffic():
    # Mock time-series data for the analytics line chart
    return [
        {"name": "Mon", "requests": 4000, "errors": 240},
        {"name": "Tue", "requests": 3000, "errors": 139},
        {"name": "Wed", "requests": 2000, "errors": 980},
        {"name": "Thu", "requests": 2780, "errors": 390},
        {"name": "Fri", "requests": 1890, "errors": 480},
        {"name": "Sat", "requests": 2390, "errors": 380},
        {"name": "Sun", "requests": 3490, "errors": 430},
    ]

class ProfileSettings(BaseModel):
    name: str
    email: str
    notificationsEnabled: bool

@app.post("/api/v1/settings/profile")
def update_profile(settings: ProfileSettings):
    # In a real app, this would update the database
    return {"status": "success", "message": "Profile updated successfully", "data": settings}

# --- iOS/Swift Dedicated Endpoints ---

class IosSyncData(BaseModel):
    last_sync_timestamp: int
    platform: str = "iOS"

@app.get("/api/v1/ios/sync", response_model=dict)
def ios_sync():
    """
    Highly optimized, strict JSON payload designed specifically for 
    Swift/Codable consumption on iOS devices.
    """
    return {
        "sync_status": "UP_TO_DATE",
        "server_time": 1721832000,
        "pending_migrations": False,
        "ios_features_enabled": ["native_push", "biometrics"]
    }


