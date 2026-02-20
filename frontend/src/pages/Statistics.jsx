// frontend/src/pages/StatisticsPage.jsx
import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext.jsx";
import FiltersPanel from "../components/statistics/FiltersPanel";
import PresetsPanel from "../components/statistics/PresetsPanel";
import StatisticsResult from "../components/statistics/StatisticsResult";
import ExportButtons from "../components/statistics/ExportButtons";
import { getStatistics } from "../api/stats";

export default function StatisticsPage() {
  const { user, loading: authLoading } = useAuth();

  // ✅ Must match backend defaultFilters + FiltersPanel
  const [filters, setFilters] = useState({
    zeitraum: { start: "", end: "" },
    residence: "",
    nationality: "",
    genderIdentity: "",
    role: ""
  });

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadStatistics = async (presetId = null) => {
    if (!user) return;
    setLoading(true);

    try {
      const res = await getStatistics(filters, presetId);
      setStats(res.data);
    } catch (err) {
      console.error("Fehler beim Laden der Statistik:", err);
      setStats(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && user) loadStatistics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, user]);

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold mb-2">Statistiken</h1>
      <p className="text-gray-600 mb-8">
        Filter auswählen oder gespeicherte Presets laden.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <FiltersPanel filters={filters} setFilters={setFilters} />

          <PresetsPanel
            userId={user?.id}
            filters={filters}
            setFilters={setFilters}
          />

          <button
            onClick={() => loadStatistics()}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            Statistiken aktualisieren
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <ExportButtons stats={stats} />

          {loading ? (
            <div className="bg-white p-10 rounded-xl shadow text-center">
              Statistik wird geladen …
            </div>
          ) : (
            <StatisticsResult stats={stats} />
          )}
        </div>
      </div>
    </div>
  );
}