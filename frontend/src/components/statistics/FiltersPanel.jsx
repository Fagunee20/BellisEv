export default function FiltersPanel({ filters, setFilters }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-4">
      <h2 className="font-bold text-lg mb-2">Filter</h2>

      {/* Zeitraum */}
      <div>
        <label className="block mb-1">Zeitraum Start</label>
        <input
          type="date"
          value={filters.zeitraum.start}
          onChange={(e) =>
            setFilters(f => ({ ...f, zeitraum: { ...f.zeitraum, start: e.target.value } }))
          }
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block mb-1">Zeitraum Ende</label>
        <input
          type="date"
          value={filters.zeitraum.end}
          onChange={(e) =>
            setFilters(f => ({ ...f, zeitraum: { ...f.zeitraum, end: e.target.value } }))
          }
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Wohnort */}
      <div>
        <label className="block mb-1">Wohnort</label>
        <input
          value={filters.wohnort}
          onChange={(e) => setFilters(f => ({ ...f, wohnort: e.target.value }))}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Nationalität */}
      <div>
        <label className="block mb-1">Nationalität</label>
        <input
          value={filters.nationalitaet}
          onChange={(e) => setFilters(f => ({ ...f, nationalitaet: e.target.value }))}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Geschlechtsidentität */}
      <div>
        <label className="block mb-1">Geschlechtsidentität</label>
        <input
          value={filters.geschlechtsidentitaet}
          onChange={(e) => setFilters(f => ({ ...f, geschlechtsidentitaet: e.target.value }))}
          className="border p-2 rounded w-full"
        />
      </div>

      {/* Alter */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block mb-1">Alter min</label>
          <input
            type="number"
            value={filters.ageMin}
            onChange={(e) => setFilters(f => ({ ...f, ageMin: e.target.value }))}
            className="border p-2 rounded w-full"
          />
        </div>
        <div>
          <label className="block mb-1">Alter max</label>
          <input
            type="number"
            value={filters.ageMax}
            onChange={(e) => setFilters(f => ({ ...f, ageMax: e.target.value }))}
            className="border p-2 rounded w-full"
          />
        </div>
      </div>

      {/* Rolle */}
      <div>
        <label className="block mb-1">Rolle</label>
        <select
          value={filters.role}
          onChange={(e) => setFilters(f => ({ ...f, role: e.target.value }))}
          className="border p-2 rounded w-full"
        >
          <option value="">Alle</option>
          <option value="Betroffene:r">Betroffene:r</option>
          <option value="Angehörige:r">Angehörige:r</option>
          <option value="Fachkraft">Fachkraft</option>
        </select>
      </div>
    </div>
  );
}
