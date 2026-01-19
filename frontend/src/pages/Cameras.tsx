import React, { useEffect, useState } from "react";
import { addCamera, listCameras } from "../api/cameras";

export default function Cameras() {
  const [cams, setCams] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", ip: "", port: 80, username: "", password: "" });
  const [msg, setMsg] = useState("");

  const load = async () => setCams(await listCameras());
  useEffect(() => { load(); }, []);

  const submit = async (e: any) => {
    e.preventDefault();
    setMsg("Adding camera...");
    try {
      await addCamera(form);
      setMsg("Camera added ✅ (Note: add RTSP in mediamtx.yml path cam<ID>)");
      setForm({ name: "", ip: "", port: 80, username: "", password: "" });
      await load();
    } catch {
      setMsg("Failed ❌ check ONVIF credentials / IP");
    }
  };

  return (
    <div className="container">
      <h2>Cameras</h2>

      <form onSubmit={submit} className="card">
        <b>Add ONVIF Camera</b>
        <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
          <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
          <input placeholder="IP (example 192.168.1.10)" value={form.ip} onChange={(e)=>setForm({...form, ip:e.target.value})}/>
          <input placeholder="Port (default 80)" type="number" value={form.port} onChange={(e)=>setForm({...form, port:Number(e.target.value)})}/>
          <input placeholder="Username" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})}/>
          <input placeholder="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}/>
          <button type="submit">Add Camera</button>
          <small>{msg}</small>
        </div>
      </form>

      <div className="grid">
        {cams.map(c => (
          <div key={c.id} className="card">
            <b>{c.name}</b>
            <div><small>{c.ip}</small></div>
            <div style={{ marginTop: 8 }}>
              <small>PTZ: {c.ptz_supported ? "Yes" : "No"}</small>
            </div>
            <div style={{ marginTop: 8 }}>
              <small><b>RTSP:</b> {c.rtsp_url}</small>
            </div>
            <div style={{ marginTop: 8 }}>
              <small><b>MediaMTX Path:</b> {c.mediamtx_path}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
