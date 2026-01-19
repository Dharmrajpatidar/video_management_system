from sqlalchemy.orm import Session
from app.models.camera import Camera
from .onvif_service import get_first_profile_token, get_rtsp_url, has_ptz

def add_camera(db: Session, payload):
    token = get_first_profile_token(payload.ip, payload.port, payload.username, payload.password)
    rtsp = get_rtsp_url(payload.ip, payload.port, payload.username, payload.password, token)
    ptz_supported = has_ptz(payload.ip, payload.port, payload.username, payload.password)

    cam = Camera(
        name=payload.name,
        ip=payload.ip,
        port=payload.port,
        username=payload.username,
        password=payload.password,
        onvif_profile_token=token,
        rtsp_url=rtsp,
        ptz_supported=ptz_supported,
        enabled=True
    )
    db.add(cam)
    db.commit()
    db.refresh(cam)

    # ✅ map mediamtx path as cam<ID>
    cam.mediamtx_path = f"cam{cam.id}"
    db.commit()
    db.refresh(cam)

    return cam

def list_cameras(db: Session):
    return db.query(Camera).all()
