import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext.jsx";
import { getUsers, deleteUser, updateUserRole } from "../api/users.js";

export default function UserList() {
  const { token, user } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers(token);
        setUsers(data);
      } catch (err) {
        setError("Fehler beim Laden der Benutzer");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Möchten Sie diesen Benutzer wirklich löschen?")) return;
    try {
      await deleteUser(id, token);
      setUsers(users.filter((u) => u._id !== id));
      setSuccess("Benutzer gelöscht");
    } catch (err) {
      setError("Fehler beim Löschen");
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      await updateUserRole(id, newRole, token);
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, role: newRole } : u))
      );
      setSuccess("Rolle aktualisiert");
    } catch {
      setError("Fehler beim Aktualisieren der Rolle");
    }
  };

  if (loading) return <div className="p-6">Lade Benutzer...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded shadow-md mt-8">
      <h1 className="text-2xl font-bold mb-4">Benutzerverwaltung</h1>

      {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-2 mb-4 rounded">{success}</div>}

      <table className="w-full border-collapse border border-gray-300 text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Email</th>
            <th className="border border-gray-300 p-2">Rolle</th>
            <th className="border border-gray-300 p-2">Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td className="border border-gray-300 p-2">{u.name}</td>
              <td className="border border-gray-300 p-2">{u.email}</td>
              <td className="border border-gray-300 p-2">
                <select
                  value={u.role}
                  onChange={(e) => handleRoleChange(u._id, e.target.value)}
                  className="border p-1 rounded"
                  disabled={u._id === user._id}
                >
                  <option value="basis">Basis</option>
                  <option value="erweiterung">Erweiterung</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td className="border border-gray-300 p-2">
                {u._id !== user._id && (
                  <button
                    onClick={() => handleDelete(u._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Löschen
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
