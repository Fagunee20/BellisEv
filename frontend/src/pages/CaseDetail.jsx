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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCaseData((prev) => ({ ...prev, [name]: value }));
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

  if (!caseData) return <div className="p-6">Lade Fall...</div>;

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded shadow-md mt-8">
      <h1 className="text-2xl font-bold mb-4">Falldetails: {caseData.alias}</h1>

      {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-2 mb-4 rounded">{success}</div>}

      <div className="space-y-4">

        {/* Basic info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Rolle</label>
            <select
              name="rollePerson"
              value={caseData.rollePerson || ""}
              onChange={handleChange}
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
              name="alter"
              type="number"
              value={caseData.alter || ""}
              onChange={handleChange}
              disabled={!editing}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Geschlechtsidentität</label>
            <select
              name="geschlechtsidentitaet"
              value={caseData.geschlechtsidentitaet || ""}
              onChange={handleChange}
              disabled={!editing}
              className="border p-2 rounded w-full"
            >
              <option value="cis weiblich">cis weiblich</option>
              <option value="cis männlich">cis männlich</option>
              <option value="trans weiblich">trans weiblich</option>
              <option value="trans männlich">trans männlich</option>
              <option value="trans nicht binär">trans nicht binär</option>
              <option value="inter">inter</option>
              <option value="agender">agender</option>
              <option value="divers">divers</option>
              <option value="keine Angabe">keine Angabe</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Sexualität</label>
            <select
              name="sexualitaet"
              value={caseData.sexualitaet || ""}
              onChange={handleChange}
              disabled={!editing}
              className="border p-2 rounded w-full"
            >
              <option value="lesbisch">lesbisch</option>
              <option value="schwul">schwul</option>
              <option value="bisexuell">bisexuell</option>
              <option value="asexuell">asexuell</option>
              <option value="heterosexuell">heterosexuell</option>
              <option value="keine Angabe">keine Angabe</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Wohnort</label>
            <input
              name="wohnort"
              value={caseData.wohnort || ""}
              onChange={handleChange}
              disabled={!editing}
              className="border p-2 rounded w-full"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Staat</label>
            <input
              name="staat"
              value={caseData.staat || ""}
              onChange={handleChange}
              disabled={!editing}
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Beruf</label>
          <input
            name="beruf"
            value={caseData.beruf || ""}
            onChange={handleChange}
            disabled={!editing}
            className="border p-2 rounded w-full"
          />
        </div>

        {/* Schwerbehinderung */}
        <div>
          <label className="block font-semibold mb-1">Schwerbehinderung</label>
          <div className="flex gap-4">
            <select
              name="schwerbehinderung.jaNein"
              value={caseData.schwerbehinderung?.jaNein || ""}
              onChange={handleChange}
              disabled={!editing}
              className="border p-2 rounded"
            >
              <option value="">—</option>
              <option value={true}>Ja</option>
              <option value={false}>Nein</option>
            </select>
            <input
              name="schwerbehinderung.art"
              value={caseData.schwerbehinderung?.art || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Art"
              className="border p-2 rounded w-full"
            />
            <input
              name="schwerbehinderung.grad"
              type="number"
              value={caseData.schwerbehinderung?.grad || ""}
              onChange={handleChange}
              disabled={!editing}
              placeholder="Grad"
              className="border p-2 rounded w-full"
            />
          </div>
        </div>

        {/* Zusatznotizen */}
        <div>
          <label className="block font-semibold mb-1">Zusatznotizen</label>
          <textarea
            name="zusatzNotizen"
            value={caseData.zusatzNotizen || ""}
            onChange={handleChange}
            disabled={!editing}
            className="border p-2 rounded w-full"
            rows={3}
          />
        </div>

        {/* Beratungen */}
        <div>
          <label className="block font-semibold mb-1">Beratungen</label>
          {caseData.beratung?.map((b, i) => (
            <div key={i} className="border p-2 rounded mb-2">
              <input
                name={`beratung.${i}.beratungsstelle`}
                value={b.beratungsstelle}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Beratungsstelle"
                className="border p-2 rounded w-full mb-1"
              />
              <input
                name={`beratung.${i}.anzahlTermine`}
                type="number"
                value={b.anzahlTermine}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Anzahl Termine"
                className="border p-2 rounded w-full mb-1"
              />
              {/* Termine nested could be added here */}
            </div>
          ))}
        </div>

        {/* Gewalt */}
        <div>
          <label className="block font-semibold mb-1">Gewalt</label>
          {caseData.gewalt?.map((g, i) => (
            <div key={i} className="border p-2 rounded mb-2">
              <input
                name={`gewalt.${i}.alterTat`}
                type="number"
                value={g.alterTat}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Alter der Tat"
                className="border p-2 rounded w-full mb-1"
              />
              <input
                name={`gewalt.${i}.zeitraum`}
                value={g.zeitraum}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Zeitraum"
                className="border p-2 rounded w-full mb-1"
              />
              <input
                name={`gewalt.${i}.vorfaelle`}
                value={g.vorfaelle}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Vorfälle"
                className="border p-2 rounded w-full mb-1"
              />
              <input
                name={`gewalt.${i}.anzahlTaeter`}
                type="number"
                value={g.anzahlTaeter}
                onChange={handleChange}
                disabled={!editing}
                placeholder="Anzahl Täter"
                className="border p-2 rounded w-full mb-1"
              />
              {/* Nested taeter array can be rendered here */}
            </div>
          ))}
        </div>

        {/* Folgen der Gewalt */}
        <div>
          <label className="block font-semibold mb-1">Folgen der Gewalt</label>
          <textarea
            name="folgenGewalt.dauerhafteBeeintraechtigung"
            value={caseData.folgenGewalt?.dauerhafteBeeintraechtigung || ""}
            onChange={handleChange}
            disabled={!editing}
            placeholder="Dauerhafte Beeinträchtigung"
            className="border p-2 rounded w-full mb-1"
          />
        </div>

        {/* DynamicData */}
        <div>
          <label className="block font-semibold mb-1">Dynamic Data</label>
          <pre className="bg-gray-100 p-2 rounded text-sm">{JSON.stringify(caseData.dynamicData, null, 2)}</pre>
        </div>
      </div>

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
