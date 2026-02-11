import { useEffect, useState } from "react";
import { listPresets, savePreset, getPreset } from "../../api/stats";

export default function PresetsPanel({ filters, setFilters, userId }) {
  const [presets, setPresets] = useState([]);
  const [name, setName] = useState("");
  const [shared, setShared] = useState(false);

  const loadPresets = async () => {
    const res = await listPresets(userId);
    setPresets(res.data);
  };

  useEffect(() => {
    loadPresets();
  }, []);

  const save = async () => {
    if (!name) return alert("Bitte Namen eingeben");
    await savePreset(name, filters, shared, userId);
    setName("");
    loadPresets();
  };

  const load = async (id) => {
    const res = await getPreset(id);
    setFilters(res.data.filters);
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

      <select
        className="input"
        onChange={e => load(e.target.value)}
      >
        <option value="">Preset laden …</option>
        {presets.map(p => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
}
