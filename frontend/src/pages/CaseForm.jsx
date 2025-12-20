import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import { createCase } from "../api/cases.js";

export default function CaseForm() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [form, setForm] = useState({
  alias: "",
  role: "Betroffene:r", // or "" if required selection
  age: "",
  genderIdentity: "keine Angabe",
  sexuality: "keine Angabe",
  residence: "",
  residenceDetail: "",
  nationality: "deutsch",
  nationalityDetail: "",
  occupation: "keine Angabe",
  disability: false,
  disabilityType: "Form der Behinderung",
  disabilityDegree: "",
  notes: "",
  consultationOffice: "",
  totalConsultations: "",
  consultationAppointments: [],
  violenceCases: [
    {
      ageAtIncident: "",
      period: "",
      incidentCount: "",
      offenderCount: "",
      offenders: [],
      violenceTypes: [],
      location: "keine Angabe",
      report: "keine Angabe",
      medical: "keine Angabe",
      confidential: "keine Angabe",
      affectedChildren: "",
      directlyAffected: "",
      notes: "",
    },
  ],
  psychologicalConsequences: [],
  physicalConsequences: [],
  otherConsequencesList: [],
  otherConsequences: "",
  accompaniments: [],
  referrals: [],
  infoSource: "Keine Angabe",
  infoSourceOther: "",
  interpreterHours: "",
  interpreterLanguages: "",
});


  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Consultation handlers
  const handleConsultationChange = (index, field, value) => {
    const updated = [...form.consultationAppointments];
    updated[index][field] = value;
    setForm({ ...form, consultationAppointments: updated });
  };
  const addConsultation = () =>
    setForm({ ...form, consultationAppointments: [...form.consultationAppointments, { date: "", type: "", location: "", notes: "" }] });
  const removeConsultation = (index) => setForm({ ...form, consultationAppointments: form.consultationAppointments.filter((_, i) => i !== index) });

  // Violence handlers
  const handleViolenceChange = (index, field, value) => {
    const updated = [...form.violenceCases];
    updated[index][field] = value;
    setForm({ ...form, violenceCases: updated });
  };
  const toggleViolenceType = (index, type) => {
    const updated = [...form.violenceCases];
    const types = updated[index].violenceTypes;
    updated[index].violenceTypes = types.includes(type) ? types.filter((t) => t !== type) : [...types, type];
    setForm({ ...form, violenceCases: updated });
  };
  const addViolenceCase = () =>
    setForm({
      ...form,
      violenceCases: [
        ...form.violenceCases,
        { ageAtIncident: "", period: "", incidentCount: "", offenderCount: "", offenders: [], violenceTypes: [], location: "", report: "", medical: "", confidential: "", affectedChildren: "", directlyAffected: "", notes: "" },
      ],
    });
  const removeViolenceCase = (index) => setForm({ ...form, violenceCases: form.violenceCases.filter((_, i) => i !== index) });

  // Consequences handlers
  const togglePsychologicalConsequence = (type) => {
    setForm((prev) => ({
      ...prev,
      psychologicalConsequences: prev.psychologicalConsequences.includes(type)
        ? prev.psychologicalConsequences.filter((t) => t !== type)
        : [...prev.psychologicalConsequences, type],
    }));
  };
  const togglePhysicalConsequence = (type) => {
    setForm((prev) => ({
      ...prev,
      physicalConsequences: prev.physicalConsequences.includes(type)
        ? prev.physicalConsequences.filter((t) => t !== type)
        : [...prev.physicalConsequences, type],
    }));
  };

  // Accompaniment/Referral handlers
  const addAccompaniment = () => setForm((prev) => ({ ...prev, accompaniment: [...prev.accompaniment, { type: "", count: "" }] }));
  const removeAccompaniment = (index) => setForm((prev) => ({ ...prev, accompaniment: prev.accompaniment.filter((_, i) => i !== index) }));
  const handleAccompanimentChange = (index, field, value) => {
    const updated = [...form.accompaniment];
    updated[index][field] = value;
    setForm({ ...form, accompaniment: updated });
  };
  const addReferral = () => setForm((prev) => ({ ...prev, referral: [...prev.referral, { type: "", count: "" }] }));
  const removeReferral = (index) => setForm((prev) => ({ ...prev, referral: prev.referral.filter((_, i) => i !== index) }));
  const handleReferralChange = (index, field, value) => {
    const updated = [...form.referral];
    updated[index][field] = value;
    setForm({ ...form, referral: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await createCase(form, token);
      setSuccess("Fall erfolgreich angelegt!");
      setTimeout(() => navigate("/cases"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Fehler beim Anlegen des Falls");
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded shadow-md mt-8">
      <h1 className="text-2xl font-bold mb-4">Neuen Fall anlegen</h1>

      {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-2 mb-4 rounded">{success}</div>}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personenbezogene Daten */}
        <div className="border rounded-lg p-6 bg-gray-50">
          <h2 className="font-semibold mb-4">Personenbezogene Daten</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Alias" name="alias" value={form.alias} onChange={handleChange} className="border rounded p-2" required />
            <select name="role" value={form.role} onChange={handleChange} className="border rounded p-2" required>
              <option value="">Rolle auswählen</option>
              <option value="Betroffene:r">Betroffene:r</option>
              <option value="Angehörige:r">Angehörige:r</option>
              <option value="Fachkraft">Fachkraft</option>
            </select>
            <input placeholder="Alter" name="age" type="number" value={form.age} onChange={handleChange} className="border rounded p-2" />
            <select name="genderIdentity" value={form.genderIdentity} onChange={handleChange} className="border rounded p-2">
              <option value="">Geschlechtsidentität</option>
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
            <select name="sexuality" value={form.sexuality} onChange={handleChange} className="border rounded p-2">
              <option value="">Sexualität</option>
              <option value="lesbisch">lesbisch</option>
              <option value="schwul">schwul</option>
              <option value="bisexuell">bisexuell</option>
              <option value="asexuell">asexuell</option>
              <option value="heterosexuell">heterosexuell</option>
              <option value="keine Angabe">keine Angabe</option>
            </select>
            <input placeholder="Wohnort" name="residence" value={form.residence} onChange={handleChange} className="border rounded p-2" />
            <input placeholder="Weitere Wohnortangaben" name="residenceDetail" value={form.residenceDetail} onChange={handleChange} className="border rounded p-2" />
            <select name="nationality" value={form.nationality} onChange={handleChange} className="border rounded p-2">
              <option value="">Staatsangehörigkeit</option>
              <option value="deutsch">deutsch</option>
              <option value="nicht deutsch">nicht deutsch</option>
            </select>
            <input placeholder="Wenn nicht deutsch, Land" name="nationalityDetail" value={form.nationalityDetail} onChange={handleChange} className="border rounded p-2" />
            <select name="occupation" value={form.occupation} onChange={handleChange} className="border rounded p-2">
              <option value="">Berufliche Situation</option>
              <option value="arbeitslos">arbeitslos</option>
              <option value="studierend">studierend</option>
              <option value="berufstäti">berufstätig</option>
              <option value="berentet">berentet</option>
              <option value="Azubi">Azubi</option>
              <option value="berufsunfähig">berufsunfähig</option>
              <option value="keine Angabe">keine Angabe</option>
            </select>

            <div className="flex items-center gap-2">
              <label>
                <input type="checkbox" checked={form.disability} onChange={(e) => setForm({ ...form, disability: e.target.checked })} /> Liegt eine Schwerbehinderung vor?
              </label>
            </div>

            {form.disability && (
              <>
                <select name="disabilityType" value={form.disabilityType} onChange={handleChange} className="border rounded p-2">
                  <option value="Form der Behinderung">Form der Behinderung</option>
                  <option value="kognitiv">kognitiv</option>
                  <option value="körperlich">körperlich</option>
                </select>
                <input placeholder="Grad der Behinderung" name="disabilityDegree" type="number" value={form.disabilityDegree} onChange={handleChange} className="border rounded p-2" />
              </>
            )}

            <textarea placeholder="Weitere Notizen" name="notes" value={form.notes} onChange={handleChange} className="border rounded p-2 col-span-2" />
          </div>
        </div>

        {/* Beratung */}
        <div className="mt-6 border rounded-lg p-6 bg-gray-50">
          <h2 className="text-xl font-bold mb-2">Beratung</h2>
          <div className="mb-4">
            <label className="block font-semibold mb-1">Zuständige Beratungsstelle</label>
            <select name="consultationOffice" value={form.consultationOffice} onChange={handleChange} className="border rounded p-2 w-full" required>
              <option value="">Bitte wählen</option>
              <option value="Queere Betroffene Stadt Leipzig">Fachberatungsstelle für queere Betroffene von sexualisierter Gewalt in der Stadt Leipzig</option>
              <option value="Landkreis Nordsachsen">Fachberatung gegen sexualisierte Gewalt im Landkreis Nordsachsen</option>
              <option value="Landkreis Leipzig">Fachberatung gegen sexualisierte Gewalt im Landkreis Leipzig</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block font-semibold mb-1">Anzahl der Beratungen insgesamt</label>
            <input type="number" name="totalConsultations" value={form.totalConsultations} onChange={handleChange} className="border rounded p-2 w-full" min={0} />
          </div>

          <h3 className="font-semibold mt-4 mb-2">Beratungstermine</h3>
          {form.consultationAppointments.map((appointment, index) => (
            <div key={index} className="border p-4 rounded mb-4 relative">
              <button type="button" className="absolute top-2 right-2 text-red-600" onClick={() => removeConsultation(index)}>Löschen</button>
              <div className="mb-2">
                <label className="block font-semibold mb-1">Datum</label>
                <input type="date" value={appointment.date} onChange={(e) => handleConsultationChange(index, "date", e.target.value)} className="border rounded p-2 w-full" />
              </div>
              <div className="mb-2">
                <label className="block font-semibold mb-1">Durchführungsart</label>
                <select value={appointment.type} onChange={(e) => handleConsultationChange(index, "type", e.target.value)} className="border rounded p-2 w-full">
                  <option value="">Bitte wählen</option>
                  <option value="persönlich">Persönlich</option>
                  <option value="video">Video</option>
                  <option value="telefon">Telefon</option>
                  <option value="aufsuchend">Aufsuchend</option>
                  <option value="schriftlich">Schriftlich</option>
                </select>
              </div>
              <div className="mb-2">
                <label className="block font-semibold mb-1">Durchführungsort</label>
                <select value={appointment.location} onChange={(e) => handleConsultationChange(index, "location", e.target.value)} className="border rounded p-2 w-full">
                  <option value="">Bitte wählen</option>
                  <option value="Leipzig Stadt">Leipzig Stadt</option>
                  <option value="Leipzig Land">Leipzig Land</option>
                  <option value="Nordsachsen">Nordsachsen</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Notizen</label>
                <textarea value={appointment.notes} onChange={(e) => handleConsultationChange(index, "notes", e.target.value)} className="border rounded p-2 w-full" rows={2} />
              </div>
            </div>
          ))}
          <button type="button" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700" onClick={addConsultation}>
            + Termin hinzufügen
          </button>
        </div>

        {/* Gewalt, Folgen, Begleitungen */}
        <div className="border rounded-lg p-6 bg-gray-50">
          <h2 className="font-semibold mb-4">Gewalttaten</h2>
          {form.violenceCases.map((v, i) => (
            <div key={i} className="border p-4 mb-4 relative rounded bg-white">
              {form.violenceCases.length > 1 && (
                <button type="button" onClick={() => removeViolenceCase(i)} className="absolute top-2 right-2 text-red-600 font-bold hover:text-red-800">
                  X
                </button>
              )}
              <input placeholder="Alter zum Tatzeitpunkt" className="border rounded p-2 mb-2 w-full" value={v.ageAtIncident} onChange={(e) => handleViolenceChange(i, "ageAtIncident", e.target.value)} />
              <input placeholder="Zeitraum" className="border rounded p-2 mb-2 w-full" value={v.period} onChange={(e) => handleViolenceChange(i, "period", e.target.value)} />
              <input placeholder="Zahl der Vorfälle" className="border rounded p-2 mb-2 w-full" value={v.incidentCount} onChange={(e) => handleViolenceChange(i, "incidentCount", e.target.value)} />
              <input placeholder="Anzahl Täter:innen" className="border rounded p-2 mb-2 w-full" value={v.offenderCount} onChange={(e) => handleViolenceChange(i, "offenderCount", e.target.value)} />

              <p className="font-semibold mt-2 mb-1">Art der Gewalt (Mehrfachauswahl)</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {["sexuelle Belästigung", "Vergewaltigung", "sexueller Missbrauch", "digitale sexuelle Gewalt", "Andere"].map((type) => (
                  <label key={type} className="flex items-center gap-2">
                    <input type="checkbox" checked={v.violenceTypes.includes(type)} onChange={() => toggleViolenceType(i, type)} />
                    {type}
                  </label>
                ))}
              </div>
              <textarea placeholder="Weitere Notizen" className="border rounded p-2 w-full" rows={2} value={v.notes} onChange={(e) => handleViolenceChange(i, "notes", e.target.value)} />
            </div>
          ))}
          <button type="button" onClick={addViolenceCase} className="text-blue-600 font-semibold">
            + Weitere Gewalttat hinzufügen
          </button>

          {/* Folgen der Gewalt */}
<h2 className="font-semibold mt-6 mb-2">Folgen der Gewalt</h2>

{/* Psychische Folgen */}
<p className="font-medium mt-2 mb-1">Psychische Folgen (Mehrfachauswahl)</p>
<div className="flex flex-wrap gap-4 mb-4">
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
  ].map((type) => (
    <label key={type} className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={form.psychologicalConsequences.includes(type)}
        onChange={() => togglePsychologicalConsequence(type)}
      />
      {type}
    </label>
  ))}
</div>

{/* Freitext für andere psychische Folgen */}
<textarea
  placeholder="Weitere psychische Folgen (optional)"
  className="border rounded p-2 w-full mb-4"
  rows={2}
  name="psychologicalNotes"
  value={form.psychologicalNotes || ""}
  onChange={handleChange}
/>

{/* Körperliche Folgen */}
<p className="font-medium mt-4 mb-1">Körperliche Folgen (Mehrfachauswahl)</p>
<div className="flex flex-wrap gap-4 mb-4">
  {[
    "Schmerzen",
    "Lähmungen",
    "Krankheit",
    "Keine Angabe",
  ].map((type) => (
    <label key={type} className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={form.physicalConsequences.includes(type)}
        onChange={() => togglePhysicalConsequence(type)}
      />
      {type}
    </label>
  ))}
</div>

{/* Dauerhafte körperliche Beeinträchtigung */}
<div className="mb-4">
  <label className="flex items-center gap-2 mb-2">
    <input
      type="checkbox"
      checked={form.permanentPhysicalImpairment || false}
      onChange={(e) =>
        setForm({ ...form, permanentPhysicalImpairment: e.target.checked })
      }
    />
    Dauerhafte körperliche Beeinträchtigung
  </label>

  {form.permanentPhysicalImpairment && (
    <textarea
      placeholder="Weitere Informationen zur dauerhaften Beeinträchtigung"
      className="border rounded p-2 w-full"
      rows={2}
      name="permanentImpairmentNotes"
      value={form.permanentImpairmentNotes || ""}
      onChange={handleChange}
    />
  )}
</div>

{/* Weitere Folgen */}
<p className="font-medium mt-4 mb-1">Weitere Folgen (Mehrfachauswahl)</p>
<div className="flex flex-wrap gap-4 mb-4">
  {[
    "Finanzielle Folgen",
    "Arbeitseinschränkung / Arbeitsunfähigkeit",
    "Verlust der Arbeitsstelle",
    "Soziale Isolation",
    "Suizidalität",
    "Keine Angabe",
  ].map((type) => (
    <label key={type} className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={form.otherConsequencesList?.includes(type) || false}
        onChange={() => {
          const list = form.otherConsequencesList || [];
          setForm({
            ...form,
            otherConsequencesList: list.includes(type)
              ? list.filter((t) => t !== type)
              : [...list, type],
          });
        }}
      />
      {type}
    </label>
  ))}
</div>

{/* Freitext Weitere Folgen */}
<textarea
  placeholder="Weitere Angaben zu den Folgen / Notizen"
  className="border rounded p-2 w-full mb-4"
  rows={3}
  name="otherConsequences"
  value={form.otherConsequences}
  onChange={handleChange}
/>


         {/* Begleitungen */}
<h2 className="font-semibold mt-6 mb-2">Begleitungen</h2>

{/* Anzahl Begleitungen insgesamt */}
<div className="mb-4">
  <label className="block font-medium mb-1">
    Anzahl Begleitungen insgesamt
  </label>
  <input
    type="number"
    min={0}
    name="totalAccompaniments"
    value={form.totalAccompaniments || ""}
    onChange={handleChange}
    className="border rounded p-2 w-full"
  />
</div>

{/* Begleitung bei (jeweils mit Anzahl) */}
<p className="font-medium mt-4 mb-2">
  Begleitung bei (jeweils mit Anzahl)
</p>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {[
    "Gerichte",
    "Polizei",
    "Rechtsanwälte(-innen)",
    "Ärzte(-innen)",
    "Rechtsmedizin",
    "Jugendamt",
    "Sozialamt",
    "Jobcenter (Arbeitsagentur)",
    "Beratungsstellen für Gewaltausübende",
    "Frauen- und Kinderschutzeinrichtungen",
    "Spezialisierte Schutzeinrichtungen",
    "Interventions- und Koordinierungsstellen",
    "Sonstige Einrichtungen oder Institutionen",
  ].map((type) => (
    <div key={type} className="flex items-center gap-3">
      <label className="flex-1">{type}</label>
      <input
        type="number"
        min={0}
        placeholder="Anzahl"
        value={form.accompaniments?.[type] || ""}
        onChange={(e) => {
          setForm((prev) => ({
            ...prev,
            accompaniments: {
              ...(prev.accompaniments || {}),
              [type]: e.target.value,
            },
          }));
        }}
        className="border rounded p-2 w-24"
      />
    </div>
  ))}
</div>

{/* Freitext bei Sonstige */}
{form.accompaniments?.["Sonstige Einrichtungen oder Institutionen"] > 0 && (
  <textarea
    placeholder="Bitte Sonstige Einrichtungen oder Institutionen genauer angeben"
    className="border rounded p-2 w-full mt-4"
    rows={2}
    name="accompanimentOtherNotes"
    value={form.accompanimentOtherNotes || ""}
    onChange={handleChange}
  />
)}
{/* Verweise */}
<h2 className="font-semibold mt-6 mb-2">Verweise</h2>

{/* Anzahl Verweise insgesamt */}
<div className="mb-4">
  <label className="block font-medium mb-1">
    Anzahl Verweise insgesamt
  </label>
  <input
    type="number"
    min={0}
    name="totalReferrals"
    value={form.totalReferrals || ""}
    onChange={handleChange}
    className="border rounded p-2 w-full"
  />
</div>

{/* Verweis an (jeweils mit Anzahl) */}
<p className="font-medium mt-4 mb-2">
  Verweis an (jeweils mit Anzahl)
</p>

<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {[
    "Gerichte",
    "Polizei",
    "Rechtsanwälte(-innen)",
    "Ärzte(-innen)",
    "Rechtsmedizin",
    "Jugendamt",
    "Sozialamt",
    "Jobcenter (Arbeitsagentur)",
    "Beratungsstellen für Gewaltausübende",
    "Frauen- und Kinderschutzeinrichtungen",
    "Spezialisierte Schutzeinrichtungen",
    "Interventions- und Koordinierungsstellen",
    "Sonstige Einrichtungen oder Institutionen",
  ].map((type) => (
    <div key={type} className="flex items-center gap-3">
      <label className="flex-1">{type}</label>
      <input
        type="number"
        min={0}
        placeholder="Anzahl"
        value={form.referrals?.[type] || ""}
        onChange={(e) => {
          setForm((prev) => ({
            ...prev,
            referrals: {
              ...(prev.referrals || {}),
              [type]: e.target.value,
            },
          }));
        }}
        className="border rounded p-2 w-24"
      />
    </div>
  ))}
</div>

{/* Freitext bei Sonstige */}
{form.referrals?.["Sonstige Einrichtungen oder Institutionen"] > 0 && (
  <textarea
    placeholder="Bitte Sonstige Einrichtungen oder Institutionen genauer angeben"
    className="border rounded p-2 w-full mt-4"
    rows={2}
    name="referralOtherNotes"
    value={form.referralOtherNotes || ""}
    onChange={handleChange}
  />
)}


         {/* ================= Weitere Daten ================= */}
<section className="border rounded-lg p-6 bg-gray-50 mt-6">
  <h2 className="font-semibold mb-4">Weitere Daten</h2>

  {/* Informationsquelle */}
  <div className="mb-4">
    <label className="block font-medium mb-1">
      Woher hat die ratsuchende Person von der Beratungsstelle erfahren?
    </label>
    <select
      name="infoSource"
      value={form.infoSource}
      onChange={handleChange}
      className="border rounded p-2 w-full"
    >
      <option value="">Bitte wählen</option>
      <option value="Selbstmeldung über Polizei">Selbstmeldung über Polizei</option>
      <option value="Private Kontakte">Private Kontakte</option>
      <option value="Beratungsstellen">Beratungsstellen</option>
      <option value="Internet">Internet</option>
      <option value="Ämter">Ämter</option>
      <option value="Gesundheitswesen">Gesundheitswesen (Arzt/Ärztin)</option>
      <option value="Rechtsanwälte">Rechtsanwälte / -innen</option>
      <option value="Andere Quelle">Andere Quelle</option>
      <option value="Keine Angabe">Keine Angabe</option>
    </select>
  </div>

  {/* Freitext bei anderer Quelle */}
  {form.infoSource === "Andere Quelle" && (
    <textarea
      name="infoSourceOther"
      value={form.infoSourceOther || ""}
      onChange={handleChange}
      placeholder="Bitte andere Quelle angeben"
      className="border rounded p-2 w-full mb-4"
      rows={2}
    />
  )}

  {/* Dolmetschungen */}
  <div className="mb-4">
    <label className="block font-medium mb-1">
      Anzahl in Anspruch genommener Dolmetschungen (in Stunden)
    </label>
    <input
      type="number"
      min={0}
      name="interpreterHours"
      value={form.interpreterHours}
      onChange={handleChange}
      className="border rounded p-2 w-full"
    />
  </div>

  {/* Sprachen nur anzeigen, wenn Stunden > 0 */}
  {Number(form.interpreterHours) > 0 && (
    <div className="mb-2">
      <label className="block font-medium mb-1">
        Sprache(n) der Dolmetschung
      </label>
      <input
        type="text"
        name="interpreterLanguages"
        value={form.interpreterLanguages}
        onChange={handleChange}
        placeholder="z. B. Arabisch, Englisch"
        className="border rounded p-2 w-full"
      />
    </div>
  )}
</section>

        </div>

        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Speichern</button>
      </form>
    </div>
  );
}
