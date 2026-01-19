from pydantic import BaseModel

class CameraCreate(BaseModel):
    name: str
    ip: str
    port: int = 80
    username: str
    password: str

class CameraOut(BaseModel):
    id: int
    name: str
    ip: str
    rtsp_url: str
    mediamtx_path: str
    ptz_supported: bool

    class Config:
        from_attributes = True
