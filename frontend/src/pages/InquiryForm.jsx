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

    // Map frontend fields → backend schema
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
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Anfrage erfolgreich gespeichert!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err);
      setError("Fehler beim Speichern der Anfrage");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Neue Anfrage erfassen</h1>
      {error && <div className="text-red-600 mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Kontaktart */}
        <div>
          <label className="block font-medium mb-1">Kontaktart</label>
          <select
            name="kontaktArt"
            value={form.kontaktArt}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Bitte wählen</option>
            <option value="Telefon">Telefon</option>
            <option value="E-Mail">E-Mail</option>
            <option value="Persönlich">Persönlich</option>
          </select>
        </div>

        {/* Datum der Anfrage */}
        <div>
          <label className="block font-medium mb-1">Datum der Anfrage</label>
          <input
            type="date"
            name="datum"
            value={form.datum}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        {/* Anfrage aus */}
        <div>
          <label className="block font-medium mb-1">Anfrage aus</label>
          <select
            name="anfrageAus"
            value={form.anfrageAus}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Bitte wählen</option>
            <option value="Leipzig Stadt">Leipzig Stadt</option>
            <option value="Leipzig Land">Leipzig Land</option>
            <option value="Nordsachsen">Nordsachsen</option>
            <option value="Sachsen">Sachsen</option>
            <option value="andere">Andere</option>
          </select>
        </div>

        {/* Wer hat angefragt */}
        <div>
          <label className="block font-medium mb-1">Wer hat angefragt</label>
          <select
            name="werHatAngefragt"
            value={form.werHatAngefragt}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Bitte wählen</option>
            <option value="F">Fachkraft</option>
            <option value="A">Angehörige:r</option>
            <option value="B">Betroffene:r</option>
            <option value="anonym">Anonym</option>
            <option value="qB">queer Betroffene:r</option>
            <option value="qF">queer Fachkraft</option>
            <option value="qA">queer Angehörige:r</option>
            <option value="queer anonym">queer anonym</option>
            <option value="FfB">Fachkraft für Betroffene</option>
            <option value="AfB">Angehörige:r für Betroffene</option>
            <option value="FFqB">Fachkraft für queere Betroffene</option>
            <option value="AfqB">Angehörige für queere Betroffene</option>
          </select>
        </div>

        {/* Art der Anfrage */}
        <div>
          <label className="block font-medium mb-1">Art der Anfrage</label>
          <select
            name="artDerAnfrage"
            value={form.artDerAnfrage}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          >
            <option value="">Bitte wählen</option>
            <option value="medizinische Soforthilfe">medizinische Soforthilfe</option>
            <option value="Vertrauliche Spurensicherung">
              Vertrauliche Spurensicherung
            </option>
            <option value="Beratungsbedarf">Beratungsbedarf</option>
            <option value="zu Rechtlichem">zu Rechtlichem</option>
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </div>

        {/* Termin vergeben */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="terminVergeben"
            checked={form.terminVergeben}
            onChange={handleChange}
          />
          <label>Termin vergeben</label>
        </div>

        {/* Termin Details */}
        {form.terminVergeben && (
          <>
            <div>
              <label className="block font-medium mb-1">Datum des Termins</label>
              <input
                type="date"
                name="terminDatum"
                value={form.terminDatum}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Ort des Termins</label>
              <select
                name="terminOrt"
                value={form.terminOrt}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              >
                <option value="">Bitte wählen</option>
                <option value="Leipzig Stadt">Leipzig Stadt</option>
                <option value="Leipzig Land">Leipzig Land</option>
                <option value="Nordsachsen">Nordsachsen</option>
              </select>
            </div>
          </>
        )}

        {/* Dolmetscher */}
        <div>
          <label className="block font-medium mb-1">Dolmetscherstunden</label>
          <input
            type="number"
            name="dolmetscherStunden"
            value={form.dolmetscherStunden}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            min="0"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">
            Dolmetscher Sprachen (Komma getrennt)
          </label>
          <input
            type="text"
            name="dolmetscherSprachen"
            value={form.dolmetscherSprachen}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            placeholder="z.B. Englisch, Spanisch"
          />
        </div>

        {/* Notizen */}
        <div>
          <label className="block font-medium mb-1">Notizen</label>
          <textarea
            name="notizen"
            value={form.notizen}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            rows={3}
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Anfrage speichern
        </button>
      </form>
    </div>
  );
}
