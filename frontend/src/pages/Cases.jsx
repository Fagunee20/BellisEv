import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import { getCases } from "../api/cases.js";

export default function Cases() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const data = await getCases(token);
        setCases(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Fehler beim Laden der Fälle");
      } finally {
        setLoading(false);
      }
    };
    fetchCases();
  }, [token]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cases;

    return cases.filter((c) => {
      const alias = (c.alias || "").toLowerCase();
      const id = (c._id || "").toLowerCase();
      return alias.includes(q) || id.includes(q);
    });
  }, [cases, query]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-700 font-semibold">Lade Fälle…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
              Alle Fälle
            </h1>
            <p className="text-gray-600 mt-1">
              Übersicht aller erfassten Beratungsfälle.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/cases/new")}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Neuer Fall
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Search + count */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="relative w-full sm:max-w-md">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Suche nach Alias oder ID…"
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm outline-none focus:ring-2 focus:ring-blue-200"
            />
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              ⌕
            </div>
          </div>

          <div className="text-sm text-gray-600">
            Anzeigen:{" "}
            <span className="font-semibold text-gray-900">{filtered.length}</span>{" "}
            / {cases.length}
          </div>
        </div>

        {/* List card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <div className="text-gray-900 font-semibold">Keine Fälle gefunden</div>
              <div className="text-gray-600 text-sm mt-1">
                Versuche einen anderen Suchbegriff oder lege einen neuen Fall an.
              </div>
              <button
                onClick={() => navigate("/cases/new")}
                className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Neuer Fall
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filtered.map((c) => {
                const alias = c.alias || "Kein Alias";
                const created =
                  c.createdAt ? new Date(c.createdAt).toLocaleDateString("de-DE") : null;

                return (
                  <button
                    key={c._id}
                    onClick={() => navigate(`/cases/${c._id}`)}
                    className="w-full text-left px-6 py-4 hover:bg-gray-50 focus:outline-none"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold text-gray-900">{alias}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          ID: {c._id}
                          {created ? ` • Erstellt: ${created}` : ""}
                        </div>
                      </div>

                      <div className="text-gray-400 mt-1">›</div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}