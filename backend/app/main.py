from fastapi import FastAPI
from app.core.db import Base, engine
from app.modules.cameras.router import router as cameras_router
from app.modules.ptz.router import router as ptz_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="VMS - FastAPI (Fastest)")

app.include_router(cameras_router)
app.include_router(ptz_router)

@app.get("/")
def root():
    return {"status": "ok", "service": "vms-backend"}
