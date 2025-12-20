import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function login(email, password) {
  try {
    const res = await axios.post(`${API_URL}/auth/login`, { email, password });
    return res.data; // { user, token }
  } catch (err) {
    console.error("Login error:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || "Login failed");
  }
}

export async function register(userData) {
  try {
    const res = await axios.post(`${API_URL}/auth/register`, userData);
    return res.data;
  } catch (err) {
    console.error("Register error:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || "Registration failed");
  }
}
