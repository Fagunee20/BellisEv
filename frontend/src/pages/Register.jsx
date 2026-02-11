import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../api/auth.js"; // ✅ make sure this is correct

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "basis",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Update form fields
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Submit registration
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const data = await register(form); // ✅ use correct imported function
      console.log("Registration response:", data);

      setSuccess("Registration successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error("Register error:", err);
      setError(err.message || "Registration failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Register</h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>
        )}
        {success && (
          <div className="bg-green-100 text-green-700 p-2 mb-4 rounded">{success}</div>
        )}

        <label className="block mb-2">
          Name:
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="border p-2 rounded w-full mt-1"
            required
          />
        </label>

        <label className="block mb-2">
          Email:
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border p-2 rounded w-full mt-1"
            required
          />
        </label>

        <label className="block mb-2">
          Password:
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="border p-2 rounded w-full mt-1"
            required
          />
        </label>

        <label className="block mb-4">
          Role:
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="border p-2 rounded w-full mt-1"
          >
            <option value="basis">Basis</option>
            <option value="erweiterung">Erweiterung</option>
            <option value="admin">Admin</option>
          </select>
        </label>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}
