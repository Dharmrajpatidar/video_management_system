from onvif import ONVIFCamera

def connect_onvif(ip: str, port: int, username: str, password: str):
    cam = ONVIFCamera(ip, port, username, password)
    media = cam.create_media_service()
    return cam, media

def get_first_profile_token(ip: str, port: int, username: str, password: str) -> str:
    cam, media = connect_onvif(ip, port, username, password)
    profiles = media.GetProfiles()
    if not profiles:
        raise ValueError("No ONVIF profiles found")
    return profiles[0].token

def get_rtsp_url(ip: str, port: int, username: str, password: str, profile_token: str) -> str:
    cam, media = connect_onvif(ip, port, username, password)
    req = media.create_type("GetStreamUri")
    req.ProfileToken = profile_token
    req.StreamSetup = {"Stream": "RTP-Unicast", "Transport": {"Protocol": "RTSP"}}
    return media.GetStreamUri(req).Uri

def has_ptz(ip: str, port: int, username: str, password: str) -> bool:
    cam = ONVIFCamera(ip, port, username, password)
    try:
        cam.create_ptz_service()
        return True
    except Exception:
        return False
