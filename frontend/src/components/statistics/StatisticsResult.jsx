export default function StatisticsResult({ stats }) {
  if (!stats) {
    return (
      <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
        Keine Statistik geladen
      </div>
    );
  }

  // Detect if all groups are empty
  const noData =
    (!stats.wohnort || Object.keys(stats.wohnort).length === 0) &&
    (!stats.nationalitaet || Object.keys(stats.nationalitaet).length === 0) &&
    (!stats.geschlechtsidentitaet ||
      Object.keys(stats.geschlechtsidentitaet).length === 0);

  if (noData) {
    return (
      <div className="bg-red-100 text-red-700 p-6 rounded-lg text-center">
        ⚠️ Keine passenden Statistiken gefunden — bitte Filter anpassen.
      </div>
    );
  }

  const renderBlock = (title, data) => {
    const entries = Object.entries(data || {});
    return (
      <div className="mb-6">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>

        {entries.length === 0 ? (
          <div className="text-gray-400">Keine Daten</div>
        ) : (
          entries.map(([key, value]) => (
            <div key={key} className="flex justify-between border-b py-1">
              <span>{key || "Unbekannt"}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow p-8">
      <h2 className="text-2xl font-bold mb-6">
        Gesamte Beratungen: {stats.gesamt ?? 0}
      </h2>

      {renderBlock("Wohnort", stats.wohnort)}
      {renderBlock("Nationalität", stats.nationalitaet)}
      {renderBlock("Geschlechtsidentität", stats.geschlechtsidentitaet)}
    </div>
  );
}
