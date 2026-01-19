from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.camera import Camera
from .service import ptz_move, ptz_stop

router = APIRouter(prefix="/ptz", tags=["PTZ"])

@router.post("/{camera_id}/move")
def move(camera_id: int, x: float, y: float, zoom: float, db: Session = Depends(get_db)):
    cam: Camera | None = db.get(Camera, camera_id)
    if not cam:
        return {"error": "camera not found"}
    ptz_move(cam.ip, cam.port, cam.username, cam.password, x, y, zoom)
    return {"status": "moving"}

@router.post("/{camera_id}/stop")
def stop(camera_id: int, db: Session = Depends(get_db)):
    cam: Camera | None = db.get(Camera, camera_id)
    if not cam:
        return {"error": "camera not found"}
    ptz_stop(cam.ip, cam.port, cam.username, cam.password)
    return {"status": "stopped"}
