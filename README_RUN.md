# VMS (Fastest Version)

## Start
docker compose up --build -d

## URLs
Backend Swagger: http://localhost:8000/docs
Frontend:       http://localhost:5173
MediaMTX WebRTC: http://localhost:8889
MediaMTX HLS:    http://localhost:8888

## Configure Camera Streams (MediaMTX pulls RTSP directly)
Edit:
mediamtx/mediamtx.yml

Example:
paths:
  cam1:
    source: rtsp://USER:PASS@192.168.1.10:554/stream1

Restart mediamtx:
docker compose restart mediamtx

Then open WebRTC:
http://localhost:8889/cam1
