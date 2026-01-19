import React from "react";
import { ptzMove, ptzStop } from "../api/ptz";

export default function PTZControls({ cameraId }: { cameraId: number }) {
  const move = (x: number, y: number, zoom: number) => () => ptzMove(cameraId, x, y, zoom);
  const stop = () => ptzStop(cameraId);

  return (
    <div className="card">
      <b>PTZ</b>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginTop: 10 }}>
        <button onClick={move(-0.5, 0.5, 0)}>↖</button>
        <button onClick={move(0, 0.5, 0)}>↑</button>
        <button onClick={move(0.5, 0.5, 0)}>↗</button>

        <button onClick={move(-0.5, 0, 0)}>←</button>
        <button onClick={stop}>■ Stop</button>
        <button onClick={move(0.5, 0, 0)}>→</button>

        <button onClick={move(-0.5, -0.5, 0)}>↙</button>
        <button onClick={move(0, -0.5, 0)}>↓</button>
        <button onClick={move(0.5, -0.5, 0)}>↘</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <button onClick={move(0, 0, 0.5)}>Zoom +</button>
        <button onClick={move(0, 0, -0.5)}>Zoom -</button>
      </div>
    </div>
  );
}
