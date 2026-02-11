import { useState } from "react";

export default function Filters({ filters, setFilters }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({
      ...prev,
      zeitraum: { ...prev.zeitraum, [name]: value }
    }));
  };

  const applyFilters = () => setFilters(localFilters);

  return (
    <div className="filters">
      <h3>Filter auswählen</h3>
      <div>
        <label>Zeitraum Start: </label>
        <input type="date" name="start" value={localFilters.zeitraum?.start || ""} onChange={handleDateChange} />
        <label>Ende: </label>
        <input type="date" name="end" value={localFilters.zeitraum?.end || ""} onChange={handleDateChange} />
      </div>
      <div>
        <label>Wohnort: </label>
        <input type="text" name="wohnort" value={localFilters.wohnort || ""} onChange={handleChange} />
      </div>
      <div>
        <label>Geschlecht: </label>
        <input type="text" name="geschlechtsidentitaet" value={localFilters.geschlechtsidentitaet || ""} onChange={handleChange} />
      </div>
      <div>
        <label>Alter: </label>
        <input type="number" name="alter" value={localFilters.alter || ""} onChange={handleChange} />
      </div>
      <div>
        <label>Nationalität: </label>
        <input type="text" name="nationalitaet" value={localFilters.nationalitaet || ""} onChange={handleChange} />
      </div>
      <button onClick={applyFilters}>Anwenden</button>
    </div>
  );
}
