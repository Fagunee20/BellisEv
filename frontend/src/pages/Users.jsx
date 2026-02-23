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

  if (loading) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-gray-700 font-semibold">Lade Benutzer…</div>
    </div>
  );
}

return (
  <div className="min-h-screen bg-gray-50">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
            Benutzerverwaltung
          </h1>
          <p className="text-gray-600 mt-1">
            Rollen verwalten und Benutzer löschen.
          </p>
        </div>

        <div className="text-sm text-gray-600">
          Gesamt: <span className="font-semibold text-gray-900">{users.length}</span>
        </div>
      </div>

      {/* Alerts */}
      <div className="space-y-3 mb-6">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            {success}
          </div>
        )}
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-gray-600">
                  Name
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-gray-600">
                  Email
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-gray-600">
                  Rolle
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-gray-600">
                  Aktionen
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {users.map((u) => {
                const isMe = u._id === user._id;

                return (
                  <tr key={u._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {/* Avatar */}
                        <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold">
                          {(u.name || "U").slice(0, 1).toUpperCase()}
                        </div>

                        <div>
                          <div className="font-semibold text-gray-900">
                            {u.name}
                            {isMe && (
                              <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                                Du
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">
                            ID: {u._id}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-sm text-gray-700">
                      {u.email}
                    </td>

                    <td className="px-4 py-3">
                      <div className="relative inline-block w-44">
                        <select
                          value={u.role}
                          onChange={(e) => handleRoleChange(u._id, e.target.value)}
                          disabled={isMe}
                          className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 pr-10 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100 disabled:text-gray-500"
                        >
                          <option value="basis">Basis</option>
                          <option value="erweiterung">Erweiterung</option>
                          <option value="admin">Admin</option>
                        </select>

                        {/* Black Arrow */}
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">
                          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path
                              fillRule="evenodd"
                              d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3">
                      {isMe ? (
                        <span className="text-sm text-gray-500">
                          Nicht möglich
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDelete(u._id)}
                          className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                        >
                          Löschen
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}

              {users.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-10 text-center text-gray-600">
                    Keine Benutzer gefunden.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-4 py-3 text-xs text-gray-500">
          Tipp: Du kannst deine eigene Rolle nicht ändern oder dich selbst löschen.
        </div>
      </div>
    </div>
  </div>
);
}
