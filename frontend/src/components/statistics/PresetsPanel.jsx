import { useEffect, useState } from "react";
import { listPresets, savePreset, getPreset } from "../../api/stats";

export default function PresetsPanel({ filters, setFilters, userId }) {
  const [presets, setPresets] = useState([]);
  const [name, setName] = useState("");
  const [shared, setShared] = useState(false);

  const loadPresets = async () => {
    try {
      const res = await listPresets(userId);
      setPresets(res.data);
    } catch (e) {
      console.error("Fehler beim Laden der Presets:", e);
    }
  };

  useEffect(() => {
    if (userId) loadPresets();
  }, [userId]);

  const save = async () => {
    if (!name) return alert("Bitte Namen eingeben");

    try {
      await savePreset(name, filters, shared, userId);
      setName("");
      loadPresets();
    } catch (e) {
      console.error("Fehler beim Speichern:", e);
    }
  };

  const load = async (id) => {
    if (!id) return;

    try {
      const res = await getPreset(id);

      // Ensures only valid filter fields are set
      setFilters({
        startDate: res.data.filters.startDate || "",
        endDate: res.data.filters.endDate || "",
        residence: res.data.filters.residence || "",
        nationality: res.data.filters.nationality || "",
        genderIdentity: res.data.filters.genderIdentity || ""
      });
    } catch (e) {
      console.error("Fehler beim Laden des Presets:", e);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="font-semibold text-xl mb-4">Presets</h2>

      <input
        className="input mb-2"
        placeholder="Preset-Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <label className="flex items-center gap-2 mb-3 text-sm">
        <input
          type="checkbox"
          checked={shared}
          onChange={e => setShared(e.target.checked)}
        />
        Für alle Mitarbeiterinnen verfügbar
      </label>

      <button
        onClick={save}
        className="w-full mb-4 bg-gray-800 text-white py-2 rounded-md"
      >
        Preset speichern
      </button>

      <select className="input" onChange={e => load(e.target.value)}>
        <option value="">Preset laden …</option>

        {presets.map((p) => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
}
