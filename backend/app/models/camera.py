from sqlalchemy import String, Boolean
from sqlalchemy.orm import Mapped, mapped_column
from app.core.db import Base

class Camera(Base):
    __tablename__ = "cameras"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    ip: Mapped[str] = mapped_column(String(64))
    port: Mapped[int]
    username: Mapped[str] = mapped_column(String(64))
    password: Mapped[str] = mapped_column(String(64))
    rtsp_url: Mapped[str] = mapped_column(String(500))
    mediamtx_path: Mapped[str] = mapped_column(String(120), default="")  # ✅ important
    onvif_profile_token: Mapped[str] = mapped_column(String(250), default="")
    ptz_supported: Mapped[bool] = mapped_column(Boolean, default=False)
    enabled: Mapped[bool] = mapped_column(Boolean, default=True)
