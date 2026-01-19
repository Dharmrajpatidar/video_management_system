import { api } from "./client";

export async function listCameras() {
  const res = await api.get("/cameras");
  return res.data;
}

export async function addCamera(payload: any) {
  const res = await api.post("/cameras", payload);
  return res.data;
}
