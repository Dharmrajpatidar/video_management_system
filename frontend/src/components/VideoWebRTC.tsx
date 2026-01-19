import React from "react";

export default function VideoWebRTC({ path }: { path: string }) {
  const url = `http://localhost:8889/${path}`;
  return (
    <div className="card">
      <div><b>WebRTC Live:</b> <small>{url}</small></div>
      <iframe
        title="webrtc"
        src={url}
        style={{ width: "100%", height: 280, border: "0", marginTop: 8 }}
      />
    </div>
  );
}
