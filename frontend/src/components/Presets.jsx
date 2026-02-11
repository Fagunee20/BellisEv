import { useEffect, useState } from "react";
import { listPresets, savePreset, getPreset } from "../api/statsApi";

export default function Presets({ filters, setFilters, userId }) {
  const [presets, setPresets] = useState([]);
  const [presetName, setPresetName] = useState("");

  const loadPresets = async () => {
    const res = await listPresets(userId);
    setPresets(res.data);
  };

  const handleSave = async () => {
    if (!presetName) return alert("Bitte Namen eingeben!");
    await savePreset(presetName, filters, false, userId);
    setPresetName("");
    loadPresets();
  };

  const handleLoad = async (presetId) => {
    const res = await getPreset(presetId);
    if (res.data?.filters) setFilters(res.data.filters);
  };

  useEffect(() => { loadPresets(); }, []);

  return (
    <div className="presets">
      <h3>Presets</h3>
      <input type="text" placeholder="Preset-Name" value={presetName} onChange={e => setPresetName(e.target.value)} />
      <button onClick={handleSave}>Speichern</button>
      <ul>
        {presets.map(p => (
          <li key={p._id}>
            {p.name} <button onClick={() => handleLoad(p._id)}>Laden</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
