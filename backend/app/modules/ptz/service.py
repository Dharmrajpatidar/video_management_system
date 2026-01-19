from onvif import ONVIFCamera

def ptz_move(ip, port, username, password, x: float, y: float, zoom: float):
    cam = ONVIFCamera(ip, port, username, password)
    media = cam.create_media_service()
    ptz = cam.create_ptz_service()
    profile = media.GetProfiles()[0]

    req = ptz.create_type("ContinuousMove")
    req.ProfileToken = profile.token
    req.Velocity = {"PanTilt": {"x": x, "y": y}, "Zoom": {"x": zoom}}
    ptz.ContinuousMove(req)

def ptz_stop(ip, port, username, password):
    cam = ONVIFCamera(ip, port, username, password)
    media = cam.create_media_service()
    ptz = cam.create_ptz_service()
    profile = media.GetProfiles()[0]

    req = ptz.create_type("Stop")
    req.ProfileToken = profile.token
    req.PanTilt = True
    req.Zoom = True
    ptz.Stop(req)
