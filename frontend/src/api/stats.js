import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Passe an dein Backend an
  headers: { "Content-Type": "application/json" }
});

export const getStatistics = (filters, presetId) => 
  api.post("/statistics/statistics", { filter: filters, presetId });

export const savePreset = (name, filters, isShared, ownerUserId) =>
  api.post("/statistics/preset", { name, filters, isShared, ownerUserId });

export const listPresets = (userId) =>
  api.get(`/presets?userId=${userId}`);

export const getPreset = (presetId) =>
  api.get(`/preset/${presetId}`);
