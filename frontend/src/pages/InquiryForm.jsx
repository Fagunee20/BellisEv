import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import axios from "axios";

export default function InquiryForm() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kontaktArt: "",
    datum: new Date().toISOString().split("T")[0],
    anfrageAus: "",
    werHatAngefragt: "",
    artDerAnfrage: "",
    terminVergeben: false,
    terminDatum: "",
    terminOrt: "",
    notizen: "",
    dolmetscherStunden: "",
    dolmetscherSprachen: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      wie: form.kontaktArt,
      datumAnfrage: form.datum,
      anfrageAus: form.anfrageAus,
      werHatAngefragt: form.werHatAngefragt,
      artDerAnfrage: form.artDerAnfrage,
      terminVergeben: form.terminVergeben,
      terminDatum: form.terminVergeben ? form.terminDatum : null,
      terminOrt: form.terminVergeben ? form.terminOrt : null,
      notizen: form.notizen,
      dolmetscherStunden: form.dolmetscherStunden
        ? Number(form.dolmetscherStunden)
        : undefined,
      dolmetscherSprachen: form.dolmetscherSprachen
        ? form.dolmetscherSprachen.split(",").map((s) => s.trim())
        : [],
    };

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/inquiries/new`,
        payload,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess("Anfrage erfolgreich gespeichert!");
      setShowDialog(true);
    } catch (err) {
      console.error(err);
      setError("Fehler beim Speichern der Anfrage");
    }
  };

  // 🔹 Reusable Select Component
  const SelectField = ({ label, required, children, ...props }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="relative">
        <select
          {...props}
          className="w-full appearance-none rounded-lg border border-gray-300 bg-white px-3 pr-12 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
        >
          {children}
        </select>

        {/* Black Arrow */}
        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-extrabold mb-6">
          Neue Anfrage erfassen
        </h1>

        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            {success}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-200 shadow-sm"
        >
          <div className="p-8 space-y-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <SelectField
                label="Kontaktart"
                name="kontaktArt"
                value={form.kontaktArt}
                onChange={handleChange}
                required
              >
                <option value="">Bitte wählen</option>
                <option value="Telefon">Telefon</option>
                <option value="E-Mail">E-Mail</option>
                <option value="Persönlich">Persönlich</option>
              </SelectField>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Datum der Anfrage
                </label>
                <input
                  type="date"
                  name="datum"
                  value={form.datum}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <SelectField
                label="Anfrage aus"
                name="anfrageAus"
                value={form.anfrageAus}
                onChange={handleChange}
                required
              >
                <option value="">Bitte wählen</option>
                <option value="Leipzig Stadt">Leipzig Stadt</option>
                <option value="Leipzig Land">Leipzig Land</option>
                <option value="Nordsachsen">Nordsachsen</option>
                <option value="Sachsen">Sachsen</option>
              </SelectField>

              <SelectField
                label="Wer hat angefragt"
                name="werHatAngefragt"
                value={form.werHatAngefragt}
                onChange={handleChange}
                required
              >
                <option value="">Bitte wählen</option>
                <option value="F">Fachkraft</option>
                <option value="A">Angehörige:r</option>
                <option value="B">Betroffene:r</option>
                <option value="anonym">Anonym</option>
              </SelectField>

              <div className="sm:col-span-2">
                <SelectField
                  label="Art der Anfrage"
                  name="artDerAnfrage"
                  value={form.artDerAnfrage}
                  onChange={handleChange}
                  required
                >
                  <option value="">Bitte wählen</option>
                  <option value="medizinische Soforthilfe">
                    medizinische Soforthilfe
                  </option>
                  <option value="Beratungsbedarf">Beratungsbedarf</option>
                  <option value="Sonstiges">Sonstiges</option>
                </SelectField>
              </div>
            </div>
            {/* Termin Section */}
<div className="border-t border-gray-200 pt-8">
  <div className="flex items-center justify-between mb-4">
    <div>
      <h2 className="text-lg font-bold text-gray-900">Termin</h2>
      <p className="text-sm text-gray-600">
        Aktivieren Sie den Schalter, wenn ein Termin vergeben wurde.
      </p>
    </div>

    <label className="flex items-center gap-2 text-sm font-semibold">
      <input
        type="checkbox"
        name="terminVergeben"
        checked={form.terminVergeben}
        onChange={handleChange}
        className="h-5 w-5 accent-blue-600"
      />
      Termin vergeben
    </label>
  </div>

  {form.terminVergeben && (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {/* Termin Datum */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Datum des Termins
        </label>
        <input
          type="date"
          name="terminDatum"
          value={form.terminDatum}
          onChange={handleChange}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {/* Termin Ort */}
      <div>
        <SelectField
          label="Ort des Termins"
          name="terminOrt"
          value={form.terminOrt}
          onChange={handleChange}
        >
          <option value="">Bitte wählen</option>
          <option value="Leipzig Stadt">Leipzig Stadt</option>
          <option value="Leipzig Land">Leipzig Land</option>
          <option value="Nordsachsen">Nordsachsen</option>
        </SelectField>
      </div>
    </div>
  )}
</div>

            {/* Notizen */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Notizen
              </label>
              <textarea
                name="notizen"
                value={form.notizen}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm min-h-[120px] focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 px-8 py-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-700"
            >
              Anfrage speichern
            </button>
          </div>
        </form>
      </div>
      {showDialog && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
    <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
      <h2 className="text-lg font-bold text-gray-900 mb-3">
        Anfrage gespeichert
      </h2>
      <p className="text-gray-600 mb-6">
        Die Anfrage wurde erfolgreich gespeichert.
      </p>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowDialog(false)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold"
        >
          Bleiben
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
        >
          Zur Übersicht
        </button>
      </div>
    </div>
  </div>
)}
    </div>
    
  );
  
}