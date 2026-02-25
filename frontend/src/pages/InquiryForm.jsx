import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import axios from "axios";

/* ================= UI STYLES ================= */

const labelCls = "block text-sm font-semibold text-gray-800 mb-2";
const inputCls =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";

/* ================= REUSABLE INPUT ================= */

const TextField = ({ label, required, ...props }) => (
  <div>
    <label className={labelCls}>
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input {...props} className={inputCls} />
  </div>
);

/* ================= REUSABLE SELECT ================= */

const SelectField = ({ label, required, children, ...props }) => (
  <div>
    <label className={labelCls}>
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

export default function InquiryForm() {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kontaktArt: "",
    datum: new Date().toISOString().split("T")[0],

    anfrageAus: "",
    anfrageAusOther: "",

    werHatAngefragt: "",
    artDerAnfrage: "",

    terminVergeben: false,
    terminDatum: "",
    terminOrt: "",
    terminOrtOther: "",

    notizen: "",
    dolmetscherStunden: "",
    dolmetscherSprachen: "",
  });

  const [error, setError] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => {
      const updatedValue = type === "checkbox" ? checked : value;

      return {
        ...prev,
        [name]: updatedValue,

        // Clear "Other" fields when switching away
        ...(name === "anfrageAus" && value !== "Andere" ? { anfrageAusOther: "" } : {}),
        ...(name === "terminOrt" && value !== "Andere" ? { terminOrtOther: "" } : {}),

        // If termin is disabled, clear termin fields
        ...(name === "terminVergeben" && checked === false
          ? { terminDatum: "", terminOrt: "", terminOrtOther: "" }
          : {}),
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // ✅ Send enum + other fields separately (matches schema)
    const payload = {
      wie: form.kontaktArt,
      datumAnfrage: form.datum,

      anfrageAus: form.anfrageAus,
      anfrageAusOther: form.anfrageAus === "Andere" ? form.anfrageAusOther : undefined,

      werHatAngefragt: form.werHatAngefragt,
      artDerAnfrage: form.artDerAnfrage,

      terminVergeben: form.terminVergeben,
      terminDatum: form.terminVergeben ? form.terminDatum : null,
      terminOrt: form.terminVergeben ? form.terminOrt : null,
      terminOrtOther:
        form.terminVergeben && form.terminOrt === "Andere" ? form.terminOrtOther : undefined,

      notizen: form.notizen,

      dolmetscherStunden: form.dolmetscherStunden ? Number(form.dolmetscherStunden) : undefined,
      dolmetscherSprachen: form.dolmetscherSprachen
        ? form.dolmetscherSprachen.split(",").map((s) => s.trim())
        : [],
    };

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/inquiries/new`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setShowDialog(true);
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.error || "Fehler beim Speichern der Anfrage");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
     <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-28">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 px-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
              Neue Anfrage anlegen
            </h1>
            <p className="text-gray-600 mt-1">Bitte alle relevanten Informationen erfassen.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Zurück
          </button>
          </div>
        {error && (
          <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>

        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Kontaktart */}
              <SelectField
                label="Kontaktart"
                name="kontaktArt"
                value={form.kontaktArt}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Bitte wählen
                </option>
                <option value="Telefon">Telefon</option>
                <option value="E-Mail">E-Mail</option>
                <option value="Persönlich">Persönlich</option>
              </SelectField>

              {/* Datum */}
              <TextField
                label="Datum der Anfrage"
                name="datum"
                type="date"
                value={form.datum}
                onChange={handleChange}
                required
              />

              {/* Anfrage aus */}
              <SelectField
                label="Anfrage aus"
                name="anfrageAus"
                value={form.anfrageAus}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Bitte wählen
                </option>
                <option value="Leipzig Stadt">Leipzig Stadt</option>
                <option value="Leipzig Land">Leipzig Land</option>
                <option value="Nordsachsen">Nordsachsen</option>
                <option value="Sachsen">Sachsen</option>
                <option value="Andere">Andere</option>
              </SelectField>

              {form.anfrageAus === "Andere" && (
                <TextField
                  label="Ort bitte angeben"
                  name="anfrageAusOther"
                  value={form.anfrageAusOther}
                  onChange={handleChange}
                  placeholder="z. B. Dresden"
                  required
                />
              )}

              {/* Wer hat angefragt */}
              <SelectField
                label="Wer hat angefragt"
                name="werHatAngefragt"
                value={form.werHatAngefragt}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Bitte wählen
                </option>
                <option value="F">Fachkraft</option>
                <option value="A">Angehörige:r</option>
                <option value="B">Betroffene:r</option>
                <option value="anonym">Anonym</option>
              </SelectField>

              {/* Art der Anfrage */}
              <div className="sm:col-span-2">
                <SelectField
                  label="Art der Anfrage"
                  name="artDerAnfrage"
                  value={form.artDerAnfrage}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Bitte wählen
                  </option>
                  <option value="medizinische Soforthilfe">medizinische Soforthilfe</option>
                  <option value="Vertrauliche Spurensicherung">Vertrauliche Spurensicherung</option>
                  <option value="Beratungsbedarf">Beratungsbedarf</option>
                  <option value="zu Rechtlichem">zu Rechtlichem</option>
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
                  <TextField
                    label="Datum des Termins"
                    name="terminDatum"
                    type="date"
                    value={form.terminDatum}
                    onChange={handleChange}
                  />

                  <div>
                    <SelectField
                      label="Ort des Termins"
                      name="terminOrt"
                      value={form.terminOrt}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Bitte wählen
                      </option>
                      <option value="Leipzig Stadt">Leipzig Stadt</option>
                      <option value="Leipzig Land">Leipzig Land</option>
                      <option value="Nordsachsen">Nordsachsen</option>
                      <option value="Andere">Andere</option>
                    </SelectField>

                    {form.terminOrt === "Andere" && (
                      <div className="mt-4">
                        <TextField
                          label="Termin-Ort bitte angeben"
                          name="terminOrtOther"
                          value={form.terminOrtOther}
                          onChange={handleChange}
                          placeholder="z. B. Klinik XYZ"
                          required
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            {/* Dolmetscher */}
<div className="border-t border-gray-200 pt-8">
  <h2 className="text-lg font-bold text-gray-900 mb-4">Dolmetscher</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">
        Dolmetscherstunden
      </label>
      <input
        type="number"
        min={0}
        name="dolmetscherStunden"
        value={form.dolmetscherStunden}
        onChange={handleChange}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="z. B. 2"
      />
    </div>
  </div>

  {Number(form.dolmetscherStunden) > 0 && (
    <div className="mt-5">
      <label className="block text-sm font-semibold text-gray-800 mb-2">
        Sprache(n) der Dolmetschung (Komma getrennt)
      </label>
      <input
        type="text"
        name="dolmetscherSprachen"
        value={form.dolmetscherSprachen}
        onChange={handleChange}
        placeholder="z. B. Arabisch, Englisch"
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
      />
      <p className="text-xs text-gray-500 mt-1">
        Mehrere Sprachen bitte mit Komma trennen.
      </p>
    </div>
  )}
</div>

            {/* Notizen */}
            <div>
              <label className={labelCls}>Notizen</label>
              <textarea
                name="notizen"
                value={form.notizen}
                onChange={handleChange}
                className={`${inputCls} min-h-[120px]`}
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

      {/* Success Dialog */}
      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Anfrage gespeichert</h2>
            <p className="text-gray-600 mb-6">Die Anfrage wurde erfolgreich gespeichert.</p>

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