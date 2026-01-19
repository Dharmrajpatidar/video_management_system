from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.db import get_db
from .schema import CameraCreate, CameraOut
from .service import add_camera, list_cameras

router = APIRouter(prefix="/cameras", tags=["Cameras"])

@router.post("", response_model=CameraOut)
def create_camera(payload: CameraCreate, db: Session = Depends(get_db)):
    return add_camera(db, payload)

@router.get("", response_model=list[CameraOut])
def get_cameras(db: Session = Depends(get_db)):
    return list_cameras(db)
