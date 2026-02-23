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
  <div className="min-h-screen bg-gray-50">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
            Falldetails
          </h1>
          <p className="text-gray-600 mt-1">
            Alias: <span className="font-semibold text-gray-900">{caseData.alias}</span>
          </p>
        </div>

        
      </div>

      {/* Alerts */}
      {(error || success) && (
        <div className="mb-6 space-y-3">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {error}
            </div>
          )}
          {success && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
              {success}
            </div>
          )}
        </div>
      )}

      {/* Card container */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
        <div className="p-6 sm:p-8 space-y-10">
          {/* Section: Personenbezogene Daten */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Personenbezogene Daten</h2>
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  editing ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-700"
                }`}
              >
                {editing ? "Bearbeitungsmodus" : "Nur Ansicht"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Rolle */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Rolle</label>
                <select
                  value={caseData.role}
                  onChange={(e) => handleChange("role", e.target.value)}
                  disabled={!editing}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                >
                  <option value="Betroffene:r">Betroffene:r</option>
                  <option value="Angehörige:r">Angehörige:r</option>
                  <option value="Fachkraft">Fachkraft</option>
                </select>
              </div>

              {/* Alter */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Alter</label>
                <input
                  type="number"
                  value={caseData.age || ""}
                  onChange={(e) => handleChange("age", e.target.value === "" ? "" : Number(e.target.value))}
                  disabled={!editing}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                  placeholder="z.B. 27"
                />
              </div>
            </div>
          </section>

          {/* Section: Gewaltfälle */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Gewaltfälle</h2>
              <p className="text-sm text-gray-600">
                {caseData.violenceCases?.length || 0} Einträge
              </p>
            </div>

            <div className="space-y-4">
              {caseData.violenceCases.map((v, i) => (
                <div
                  key={i}
                  className="relative rounded-xl border border-gray-200 bg-gray-50 p-4 sm:p-5"
                >
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        Gewaltfall #{i + 1}
                      </p>
                      <p className="text-xs text-gray-600">
                        Bitte Daten so genau wie möglich erfassen.
                      </p>
                    </div>

                    {editing && (
                      <button
                        onClick={() => handleDeleteAct(i)}
                        className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
                        title="Löschen"
                      >
                        Löschen
                      </button>
                    )}
                  </div>

                  {/* Fields grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Alter zum Zeitpunkt
                      </label>
                      <input
                        type="number"
                        value={v.ageAtIncident || ""}
                        onChange={(e) =>
                          handleChange(`violenceCases.${i}.ageAtIncident`, e.target.value === "" ? "" : Number(e.target.value))
                        }
                        disabled={!editing}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                        placeholder="z.B. 19"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Zeitraum
                      </label>
                      <input
                        value={v.period || ""}
                        onChange={(e) => handleChange(`violenceCases.${i}.period`, e.target.value)}
                        disabled={!editing}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                        placeholder="z.B. 2021–2022"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Anzahl Vorfälle
                      </label>
                      <input
                        type="number"
                        value={v.incidentCount || ""}
                        onChange={(e) =>
                          handleChange(`violenceCases.${i}.incidentCount`, e.target.value === "" ? "" : Number(e.target.value))
                        }
                        disabled={!editing}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                        placeholder="z.B. 3"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Anzahl Täter
                      </label>
                      <input
                        type="number"
                        value={v.offenderCount || ""}
                        onChange={(e) =>
                          handleChange(`violenceCases.${i}.offenderCount`, e.target.value === "" ? "" : Number(e.target.value))
                        }
                        disabled={!editing}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                        placeholder="z.B. 1"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Täter (kommagetrennt)
                      </label>
                      <input
                        value={v.offenders?.join(", ") || ""}
                        onChange={(e) =>
                          handleChange(
                            `violenceCases.${i}.offenders`,
                            e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean)
                          )
                        }
                        disabled={!editing}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100"
                        placeholder="z.B. Partner, Bekannter"
                      />
                    </div>

                    <div className="lg:col-span-3">
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Gewaltarten (Mehrfachauswahl)
                      </label>
                      <select
                        multiple
                        value={v.violenceTypes || []}
                        onChange={(e) =>
                          handleChange(
                            `violenceCases.${i}.violenceTypes`,
                            Array.from(e.target.selectedOptions).map((o) => o.value)
                          )
                        }
                        disabled={!editing}
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100 min-h-[120px]"
                      >
                        {[
                          "sexuelle Belästigung",
                          "Vergewaltigung",
                          "sexueller Missbrauch",
                          "digitale sexuelle Gewalt",
                          "Andere",
                        ].map((vt) => (
                          <option key={vt} value={vt}>
                            {vt}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 mt-2">
                        Tipp: Strg/Cmd gedrückt halten für Mehrfachauswahl.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section: Psychologische Folgen */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Psychologische Folgen</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Auswahl (Mehrfach)
                </label>
                <select
                  multiple
                  value={caseData.psychologicalConsequences || []}
                  onChange={(e) =>
                    handleChange(
                      "psychologicalConsequences",
                      Array.from(e.target.selectedOptions).map((o) => o.value)
                    )
                  }
                  disabled={!editing}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100 min-h-[180px]"
                >
                  {[
                    "Depression",
                    "Angststörung",
                    "PTBS",
                    "Burn-Out",
                    "Schlafstörungen",
                    "Sucht/Abhängigkeit",
                    "Kommunikationsschwierigkeiten",
                    "Vernachlässigung alltäglicher Dinge",
                    "Andere Diagnose",
                    "Keine Angabe",
                  ].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Notizen</label>
                <textarea
                  value={caseData.psychologicalNotes || ""}
                  onChange={(e) => handleChange("psychologicalNotes", e.target.value)}
                  disabled={!editing}
                  placeholder="Zusätzliche Hinweise…"
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-100 min-h-[180px]"
                />
              </div>
            </div>
          </section>

          {/* Section: Dynamic Data */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold text-gray-900">Dynamic Data</h2>
              <span className="text-xs text-gray-500">Read-only</span>
            </div>

            <pre className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-xs overflow-auto">
{JSON.stringify(caseData.dynamicData, null, 2)}
            </pre>
          </section>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 px-6 sm:px-8 py-4 flex items-center justify-end gap-3 bg-white rounded-b-2xl">
          <button
            onClick={() => navigate("/cases")}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Zurück
          </button>

          {!editing ? (
            <button
              onClick={() => {
                setError("");
                setSuccess("");
                setEditing(true);
              }}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Bearbeiten
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
            >
              Speichern
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
);
}
