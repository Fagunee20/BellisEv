import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Get all users (ADMIN ONLY)
export async function getUsers(token) {
  const res = await axios.get(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
}

// Delete a user by ID (ADMIN ONLY)
export async function deleteUser(id, token) {
  const res = await axios.delete(`${API_URL}/users/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
}

// Update user role (ADMIN ONLY)
export async function updateUserRole(id, role, token) {
  const res = await axios.put(
    `${API_URL}/users/${id}/role`,
    { role },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
}
