import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import { getCaseById, updateCase } from "../api/cases.js";

export default function CaseDetail() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [caseData, setCaseData] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchCase = async () => {
      try {
        const data = await getCaseById(id, token);
        setCaseData(data);
      } catch (err) {
        setError("Fehler beim Laden des Falls");
      }
    };
    fetchCase();
  }, [id, token]);

  const handleChange = (path, value) => {
    // Update nested properties safely
    setCaseData((prev) => {
      const updated = { ...prev };
      const keys = path.split(".");
      let obj = updated;
      keys.forEach((k, i) => {
        if (i === keys.length - 1) obj[k] = value;
        else obj[k] = obj[k] ?? {};
        obj = obj[k];
      });
      return updated;
    });
  };

  const handleSave = async () => {
    try {
      const updated = await updateCase(id, caseData, token);
      setCaseData(updated);
      setEditing(false);
      setSuccess("Fall erfolgreich aktualisiert!");
      setTimeout(() => setSuccess(""), 2000);
    } catch (err) {
      setError("Fehler beim Aktualisieren des Falls");
    }
  };

  const handleDeleteAct = async (index) => {
    if (!window.confirm("Alle Daten zu diesem Gewaltfall löschen?")) return;

    // Remove act from frontend state
    const updated = { ...caseData };
    updated.violenceCases = updated.violenceCases.filter((_, i) => i !== index);
    setCaseData(updated);

    // Save entire case to persist deletion
    try {
      await updateCase(id, updated, token);
      setSuccess("Gewaltfall gelöscht!");
      setTimeout(() => setSuccess(""), 2000);
    } catch (err) {
      console.error(err);
      setError("Fehler beim Löschen des Gewaltfalls");
    }
  };

  if (!caseData) return <div className="p-6">Lade Fall...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded shadow-md mt-8">
      <h1 className="text-2xl font-bold mb-4">Falldetails: {caseData.alias}</h1>

      {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-2 mb-4 rounded">{success}</div>}

      <div className="space-y-6">
        {/* Personenbezogene Daten */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Rolle</label>
            <select
              value={caseData.role}
              onChange={(e) => handleChange("role", e.target.value)}
              disabled={!editing}
              className="border p-2 rounded w-full"
            >
              <option value="Betroffene:r">Betroffene:r</option>
              <option value="Angehörige:r">Angehörige:r</option>
              <option value="Fachkraft">Fachkraft</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">Alter</label>
            <input
              type="number"
              value={caseData.age || ""}
              onChange={(e) => handleChange("age", Number(e.target.value))}
              disabled={!editing}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        {/* Weitere Felder */}
        {/* Geschlechtsidentität, Sexualität, Wohnort, Nationalität, Beruf, Schwerbehinderung, Notizen */}
        {/* ... (keep all your existing input/select fields here) */}

        {/* Gewaltfälle */}
        <div>
          <label className="block font-semibold mb-1">Gewaltfälle</label>
          {caseData.violenceCases.map((v, i) => (
            <div key={i} className="border p-2 rounded mb-2 relative">
              {/* Delete button */}
              {editing && (
                <button
                  onClick={() => handleDeleteAct(i)}
                  className="absolute top-2 right-2 text-red-600 hover:text-red-800 font-bold"
                  title="Löschen"
                >
                  &times;
                </button>
              )}

              <input
                type="number"
                placeholder="Alter"
                value={v.ageAtIncident || ""}
                onChange={(e) => handleChange(`violenceCases.${i}.ageAtIncident`, Number(e.target.value))}
                disabled={!editing}
                className="border p-2 rounded w-full mb-1"
              />
              <input
                placeholder="Zeitraum"
                value={v.period || ""}
                onChange={(e) => handleChange(`violenceCases.${i}.period`, e.target.value)}
                disabled={!editing}
                className="border p-2 rounded w-full mb-1"
              />
              <input
                placeholder="Anzahl Vorfälle"
                type="number"
                value={v.incidentCount || ""}
                onChange={(e) => handleChange(`violenceCases.${i}.incidentCount`, Number(e.target.value))}
                disabled={!editing}
                className="border p-2 rounded w-full mb-1"
              />
              <input
                placeholder="Anzahl Täter"
                type="number"
                value={v.offenderCount || ""}
                onChange={(e) => handleChange(`violenceCases.${i}.offenderCount`, Number(e.target.value))}
                disabled={!editing}
                className="border p-2 rounded w-full mb-1"
              />
              <input
                placeholder="Täter"
                value={v.offenders?.join(", ") || ""}
                onChange={(e) => handleChange(`violenceCases.${i}.offenders`, e.target.value.split(",").map(s => s.trim()))}
                disabled={!editing}
                className="border p-2 rounded w-full mb-1"
              />
              <select
                multiple
                value={v.violenceTypes || []}
                onChange={(e) => handleChange(`violenceCases.${i}.violenceTypes`, Array.from(e.target.selectedOptions).map(o => o.value))}
                disabled={!editing}
                className="border p-2 rounded w-full mb-1"
              >
                {["sexuelle Belästigung","Vergewaltigung","sexueller Missbrauch","digitale sexuelle Gewalt","Andere"].map(vt => (
                  <option key={vt} value={vt}>{vt}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Folgen der Gewalt */}
        <div>
          <label className="block font-semibold mb-1">Psychologische Folgen</label>
          <select
            multiple
            value={caseData.psychologicalConsequences || []}
            onChange={(e) => handleChange("psychologicalConsequences", Array.from(e.target.selectedOptions).map(o => o.value))}
            disabled={!editing}
            className="border p-2 rounded w-full mb-1"
          >
            {["Depression","Angststörung","PTBS","Burn-Out","Schlafstörungen","Sucht/Abhängigkeit","Kommunikationsschwierigkeiten","Vernachlässigung alltäglicher Dinge","Andere Diagnose","Keine Angabe"].map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          <textarea
            value={caseData.psychologicalNotes || ""}
            onChange={(e) => handleChange("psychologicalNotes", e.target.value)}
            disabled={!editing}
            placeholder="Notizen"
            className="border p-2 rounded w-full mb-1"
          />
        </div>

        {/* Dynamic Data */}
        <div>
          <label className="block font-semibold mb-1">Dynamic Data</label>
          <pre className="bg-gray-100 p-2 rounded text-sm">{JSON.stringify(caseData.dynamicData, null, 2)}</pre>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => navigate("/cases")}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Zurück
        </button>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Bearbeiten
          </button>
        )}
        {editing && (
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Speichern
          </button>
        )}
      </div>
    </div>
  );
}
