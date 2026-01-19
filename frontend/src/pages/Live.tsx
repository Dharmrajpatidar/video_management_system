import React, { useEffect, useState } from "react";
import { listCameras } from "../api/cameras";
import VideoWebRTC from "../components/VideoWebRTC";
import PTZControls from "../components/PTZControls";

export default function Live() {
  const [cams, setCams] = useState<any[]>([]);
  useEffect(() => { (async () => setCams(await listCameras()))(); }, []);

  return (
    <div className="container">
      <h2>Live View (WebRTC via MediaMTX)</h2>

      <div className="card">
        <b>IMPORTANT</b>
        <div style={{ marginTop: 6 }}>
          MediaMTX pulls RTSP directly from <code>mediamtx/mediamtx.yml</code>.
          For each camera, ensure you have path configured:
          <br />
          <code>paths: camX: source: rtsp://...</code>
        </div>
      </div>

      <div className="grid">
        {cams.map(c => (
          <div key={c.id}>
            <div className="card">
              <b>{c.name}</b>
              <div><small>Path: {c.mediamtx_path}</small></div>
            </div>
            <VideoWebRTC path={c.mediamtx_path || `cam${c.id}`} />
            {c.ptz_supported ? <PTZControls cameraId={c.id} /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
