import { useState } from "react";
import { useAuth } from "../context/authContext.jsx";
import { useNavigate } from "react-router-dom";
import faviconImg from "../images/Favicon.png";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const result = await login(form.email, form.password);

      if (result.success) {
        const user = JSON.parse(localStorage.getItem("user"));
        navigate(`/dashboard/${user.role}`);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-100">
        <img
                src={faviconImg}
                className="w-full h-50 object-contain p-4 "
              />
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
        {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}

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

        <label className="block mb-4">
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

        <button
          type="submit"
          className="bg-blue-800 text-white p-2 rounded w-full hover:bg-blue-900 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
