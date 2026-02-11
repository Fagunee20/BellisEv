import { useEffect, useState } from "react";
import { useAuth } from "../context/authContext.jsx";
import FiltersPanel from "../components/statistics/FiltersPanel";
import PresetsPanel from "../components/statistics/PresetsPanel";
import StatisticsResult from "../components/statistics/StatisticsResult";
import ExportButtons from "../components/statistics/ExportButtons";
import { getStatistics } from "../api/stats";

export default function StatisticsPage() {
  const { user, loading: authLoading } = useAuth();

  const [filters, setFilters] = useState({
    zeitraum: { start: "", end: "" },
    wohnort: "",
    nationalitaet: "",
    geschlechtsidentitaet: "",
    ageMin: "",
    ageMax: "",
    role: "",
  });

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const mapFiltersToBackend = () => ({
  startDate: filters.zeitraum.start || null,
  endDate: filters.zeitraum.end || null,
  residence: filters.wohnort || null,
  nationality: filters.nationalitaet || null,
  genderIdentity: filters.geschlechtsidentitaet || null,
  role: filters.role || null,
  ageMin: filters.ageMin ? Number(filters.ageMin) : null,
  ageMax: filters.ageMax ? Number(filters.ageMax) : null,
});


  const loadStatistics = async (presetId = null) => {
    if (!user) return;
    setLoading(true);

    const payload = {
      filter: mapFiltersToBackend(),
      userId: user.id,
      ...(presetId ? { presetId } : {}),
    };

    try {
      const res = await getStatistics(payload);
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
  }, [authLoading, user]);

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold mb-2">Statistiken</h1>
      <p className="text-gray-600 mb-8">Filter auswählen oder gespeicherte Presets laden.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <FiltersPanel filters={filters} setFilters={setFilters} />
          <PresetsPanel filters={filters} setFilters={setFilters} userId={user?.id} loadStatistics={loadStatistics} />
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
            <div className="bg-white p-10 rounded-xl shadow text-center">Statistik wird geladen …</div>
          ) : (
            <StatisticsResult stats={stats} />
          )}
        </div>
      </div>
    </div>
  );
}
