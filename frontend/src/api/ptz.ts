import { api } from "./client";

export async function ptzMove(cameraId: number, x: number, y: number, zoom: number) {
  const res = await api.post(`/ptz/${cameraId}/move?x=${x}&y=${y}&zoom=${zoom}`);
  return res.data;
}

export async function ptzStop(cameraId: number) {
  const res = await api.post(`/ptz/${cameraId}/stop`);
  return res.data;
}
