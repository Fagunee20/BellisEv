export default function FiltersPanel({ filters, setFilters }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-4">
      <h2 className="font-bold text-lg mb-2">Filter</h2>

      {/* Zeitraum */}
      <div>
        <label>Startdatum</label>
        <input
          type="date"
          value={filters.zeitraum?.start || ""}
          onChange={(e) =>
            setFilters({
              ...filters,
              zeitraum: { ...filters.zeitraum, start: e.target.value }
            })
          }
          className="border p-2 w-full rounded"
        />
      </div>

      <div>
        <label>Enddatum</label>
        <input
          type="date"
          value={filters.zeitraum?.end || ""}
          onChange={(e) =>
            setFilters({
              ...filters,
              zeitraum: { ...filters.zeitraum, end: e.target.value }
            })
          }
          className="border p-2 w-full rounded"
        />
      </div>

      {/* Residence */}
      <div>
        <label>Wohnort</label>
        <input
          value={filters.residence}
          onChange={(e) =>
            setFilters({ ...filters, residence: e.target.value })
          }
          className="border p-2 w-full rounded"
        />
      </div>

      {/* Nationalität */}
      <div>
        <label>Nationalität</label>
        <select
          value={filters.nationality}
          onChange={(e) =>
            setFilters({ ...filters, nationality: e.target.value })
          }
          className="border p-2 w-full rounded"
        >
          <option value="">Alle</option>
          <option value="deutsch">Deutsch</option>
          <option value="nicht deutsch">Nicht Deutsch</option>
        </select>
      </div>

      {/* Gender Identity */}
      <div>
        <label>Geschlechtsidentität</label>
        <select
          value={filters.genderIdentity}
          onChange={(e) =>
            setFilters({ ...filters, genderIdentity: e.target.value })
          }
          className="border p-2 w-full rounded"
        >
          <option value="">Alle</option>
          <option value="cis weiblich">Cis Weiblich</option>
          <option value="cis männlich">Cis Männlich</option>
          <option value="trans weiblich">Trans Weiblich</option>
          <option value="trans männlich">Trans Männlich</option>
          <option value="nicht binär">Nicht Binär</option>
        </select>
      </div>
    </div>
  );
}
