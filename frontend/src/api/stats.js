// frontend/src/api/stats.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

// Stats
export const getStatistics = (filters, presetId) =>
  api.post("/statistics/statistics", { filter: filters, presetId });

// Presets (use /api/presets)
export const savePreset = (name, filters, isShared, ownerUserId) =>
  api.post("/presets", { name, filters, isShared, ownerUserId });

export const listPresets = (userId) =>
  api.get(`/presets?userId=${userId}`);

export const getPreset = (presetId) =>
  api.get(`/presets/${presetId}`);