import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create a new inquiry
export async function createInquiry(data) {
  const res = await axios.post(`${API_URL}/inquiries/new`, data);
  return res.data;
}

// Get all inquiries (admin panel)
export async function getInquiries() {
  const res = await axios.get(`${API_URL}/inquiries`);
  return res.data;
}
