import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function getCases(token) {
  const res = await axios.get(`${API_URL}/cases`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function getCaseById(id, token) {
  const res = await axios.get(`${API_URL}/cases/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function createCase(data, token) {
  const res = await axios.post(`${API_URL}/cases/new`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function updateCase(id, data, token) {
  const res = await axios.put(`${API_URL}/cases/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}
