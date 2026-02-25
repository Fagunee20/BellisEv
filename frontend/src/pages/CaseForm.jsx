import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext.jsx";
import { createCase } from "../api/cases.js";

// ----- UI helpers -----
  const inputCls =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";
  const cardCls = "bg-white rounded-2xl border border-gray-200 shadow-sm";
  const cardInner = "p-6 sm:p-8";
  const labelCls = "block text-sm font-semibold text-gray-800 mb-2";

  const Arrow = () => (
    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">
      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  );

  const SelectField = ({ label, required, children, ...props }) => (
    <div>
      <label className={labelCls}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <select {...props} className={`${inputCls} appearance-none pr-12`}>
          {children}
        </select>
        <Arrow />
      </div>
    </div>
  );

  const TextField = ({ label, required, ...props }) => (
    <div>
      <label className={labelCls}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input {...props} className={inputCls} />
    </div>
  );

  const TextAreaField = ({ label, ...props }) => (
    <div>
      <label className={labelCls}>{label}</label>
      <textarea {...props} className={`${inputCls} min-h-[110px]`} />
    </div>
  );

  const PillCheckbox = ({ checked, onChange, children }) => (
    <button
      type="button"
      onClick={onChange}
      className={[
        "px-3 py-2 rounded-lg border text-sm font-semibold",
        checked ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-800 border-gray-300 hover:bg-gray-50",
      ].join(" ")}
    >
      {children}
    </button>
  );

export default function CaseForm() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [form, setForm] = useState({
    alias: "",
    role: "Betroffene:r",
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
    psychologicalNotes: "",
    physicalConsequences: [],
    permanentPhysicalImpairment: false,
    permanentImpairmentNotes: "",
    otherConsequencesList: [],
    otherConsequences: "",

    // these are objects in UI usage (type -> number)
    totalAccompaniments: "",
    accompaniments: {},
    accompanimentOtherNotes: "",

    totalReferrals: "",
    referrals: {},
    referralOtherNotes: "",

    infoSource: "Keine Angabe",
    infoSourceOther: "",
    interpreterHours: "",
    interpreterLanguages: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // // ----- UI helpers -----
  // const inputCls =
  //   "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200";
  // const cardCls = "bg-white rounded-2xl border border-gray-200 shadow-sm";
  // const cardInner = "p-6 sm:p-8";
  // const labelCls = "block text-sm font-semibold text-gray-800 mb-2";

  // const Arrow = () => (
  //   <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black">
  //     <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
  //       <path
  //         fillRule="evenodd"
  //         d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
  //         clipRule="evenodd"
  //       />
  //     </svg>
  //   </div>
  // );

  // const SelectField = ({ label, required, children, ...props }) => (
  //   <div>
  //     <label className={labelCls}>
  //       {label} {required && <span className="text-red-500">*</span>}
  //     </label>
  //     <div className="relative">
  //       <select {...props} className={`${inputCls} appearance-none pr-12`}>
  //         {children}
  //       </select>
  //       <Arrow />
  //     </div>
  //   </div>
  // );

  // const TextField = ({ label, required, ...props }) => (
  //   <div>
  //     <label className={labelCls}>
  //       {label} {required && <span className="text-red-500">*</span>}
  //     </label>
  //     <input {...props} className={inputCls} />
  //   </div>
  // );

  // const TextAreaField = ({ label, ...props }) => (
  //   <div>
  //     <label className={labelCls}>{label}</label>
  //     <textarea {...props} className={`${inputCls} min-h-[110px]`} />
  //   </div>
  // );

  // const PillCheckbox = ({ checked, onChange, children }) => (
  //   <button
  //     type="button"
  //     onClick={onChange}
  //     className={[
  //       "px-3 py-2 rounded-lg border text-sm font-semibold",
  //       checked ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-800 border-gray-300 hover:bg-gray-50",
  //     ].join(" ")}
  //   >
  //     {children}
  //   </button>
  // );

  // ----- handlers -----
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleConsultationChange = (index, field, value) => {
    const updated = [...form.consultationAppointments];
    updated[index] = { ...(updated[index] || {}), [field]: value };
    setForm({ ...form, consultationAppointments: updated });
  };

  const addConsultation = () =>
    setForm({
      ...form,
      consultationAppointments: [
        ...form.consultationAppointments,
        { date: "", type: "", location: "", notes: "" },
      ],
    });

  const removeConsultation = (index) =>
    setForm({
      ...form,
      consultationAppointments: form.consultationAppointments.filter((_, i) => i !== index),
    });

  const handleViolenceChange = (index, field, value) => {
    const updated = [...form.violenceCases];
    updated[index] = { ...updated[index], [field]: value };
    setForm({ ...form, violenceCases: updated });
  };

  const toggleViolenceType = (index, type) => {
    const updated = [...form.violenceCases];
    const types = updated[index].violenceTypes || [];
    updated[index].violenceTypes = types.includes(type)
      ? types.filter((t) => t !== type)
      : [...types, type];
    setForm({ ...form, violenceCases: updated });
  };

  const addViolenceCase = () =>
    setForm({
      ...form,
      violenceCases: [
        ...form.violenceCases,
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
    });

  const removeViolenceCase = (index) =>
    setForm({ ...form, violenceCases: form.violenceCases.filter((_, i) => i !== index) });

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

  const toggleOtherConsequence = (type) => {
    setForm((prev) => {
      const list = prev.otherConsequencesList || [];
      return {
        ...prev,
        otherConsequencesList: list.includes(type) ? list.filter((t) => t !== type) : [...list, type],
      };
    });
  };

  const setCountMapValue = (key, field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: {
        ...(prev[field] || {}),
        [key]: value,
      },
    }));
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

  // ----- options -----
  const violenceTypeOptions = [
    "sexuelle Belästigung",
    "Vergewaltigung",
    "sexueller Missbrauch",
    "digitale sexuelle Gewalt",
    "Andere",
  ];

  const psychOptions = [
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
  ];

  const physicalOptions = ["Schmerzen", "Lähmungen", "Krankheit", "Keine Angabe"];

  const otherOptions = [
    "Finanzielle Folgen",
    "Arbeitseinschränkung / Arbeitsunfähigkeit",
    "Verlust der Arbeitsstelle",
    "Soziale Isolation",
    "Suizidalität",
    "Keine Angabe",
  ];

  const institutions = [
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
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-28">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 px-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
              Neuen Fall anlegen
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

        {/* Alerts */}
        <div className="space-y-3 mb-6">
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1) Personen */}
          <section className={cardCls}>
            <div className={cardInner}>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Personenbezogene Daten</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <TextField label="Alias" name="alias" value={form.alias} onChange={handleChange} required  placeholder="alias"/>
                <SelectField label="Rolle" name="role" value={form.role} onChange={handleChange} required>
                  <option value="" disabled hidden> Bitte auswählen</option>
                  <option value="Betroffene:r">Betroffene:r</option>
                  <option value="Angehörige:r">Angehörige:r</option>
                  <option value="Fachkraft">Fachkraft</option>
                </SelectField>

                <TextField label="Alter" type="number" name="age" value={form.age} onChange={handleChange} placeholder="z.B. 27" />
                <SelectField label="Geschlechtsidentität" name="genderIdentity" value={form.genderIdentity} onChange={handleChange}>
                  <option value="cis weiblich">cis weiblich</option>
                  <option value="cis männlich">cis männlich</option>
                  <option value="trans weiblich">trans weiblich</option>
                  <option value="trans männlich">trans männlich</option>
                  <option value="trans nicht binär">trans nicht binär</option>
                  <option value="inter">inter</option>
                  <option value="agender">agender</option>
                  <option value="divers">divers</option>
                  <option value="keine Angabe">keine Angabe</option>
                </SelectField>

                <SelectField label="Sexualität" name="sexuality" value={form.sexuality} onChange={handleChange}>
                  <option value="lesbisch">lesbisch</option>
                  <option value="schwul">schwul</option>
                  <option value="bisexuell">bisexuell</option>
                  <option value="asexuell">asexuell</option>
                  <option value="heterosexuell">heterosexuell</option>
                  <option value="keine Angabe">keine Angabe</option>
                </SelectField>

                <TextField label="Wohnort" name="residence" value={form.residence} onChange={handleChange} />
                <TextField label="Weitere Wohnortangaben" name="residenceDetail" value={form.residenceDetail} onChange={handleChange} />

                <SelectField label="Staatsangehörigkeit" name="nationality" value={form.nationality} onChange={handleChange}>
                  <option value="deutsch">deutsch</option>
                  <option value="nicht deutsch">nicht deutsch</option>
                </SelectField>

                <TextField label="Wenn nicht deutsch, Land" name="nationalityDetail" value={form.nationalityDetail} onChange={handleChange} />

                <SelectField label="Berufliche Situation" name="occupation" value={form.occupation} onChange={handleChange}>
                  <option value="arbeitslos">arbeitslos</option>
                  <option value="studierend">studierend</option>
                  <option value="berufstätig">berufstätig</option>
                  <option value="berentet">berentet</option>
                  <option value="Azubi">Azubi</option>
                  <option value="berufsunfähig">berufsunfähig</option>
                  <option value="keine Angabe">keine Angabe</option>
                </SelectField>

                <div className="sm:col-span-2 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Schwerbehinderung</div>
                    <div className="text-xs text-gray-600">Aktivieren, wenn eine Schwerbehinderung vorliegt.</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.disability}
                    onChange={(e) => setForm({ ...form, disability: e.target.checked })}
                    className="h-5 w-5 accent-blue-600"
                  />
                </div>

                {form.disability && (
                  <>
                    <SelectField label="Form der Behinderung" name="disabilityType" value={form.disabilityType} onChange={handleChange}>
                      <option value="Form der Behinderung">Form der Behinderung</option>
                      <option value="kognitiv">kognitiv</option>
                      <option value="körperlich">körperlich</option>
                    </SelectField>
                    <TextField
                      label="Grad der Behinderung"
                      type="number"
                      name="disabilityDegree"
                      value={form.disabilityDegree}
                      onChange={handleChange}
                    />
                  </>
                )}

                <div className="sm:col-span-2">
                  <TextAreaField label="Weitere Notizen" name="notes" value={form.notes} onChange={handleChange} />
                </div>
              </div>
            </div>
          </section>

          {/* 2) Beratung */}
          <section className={cardCls}>
            <div className={cardInner}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Beratung</h2>
                  <p className="text-sm text-gray-600 mt-1">Zuständige Stelle und Termine verwalten.</p>
                </div>
                <button
                  type="button"
                  onClick={addConsultation}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  + Termin hinzufügen
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <SelectField
                  label="Zuständige Beratungsstelle"
                  name="consultationOffice"
                  value={form.consultationOffice}
                  onChange={handleChange}
                  required
                >
                  <option value="">Bitte wählen</option>
                  <option value="Queere Betroffene Stadt Leipzig">
                    Fachberatungsstelle für queere Betroffene (Stadt Leipzig)
                  </option>
                  <option value="Landkreis Nordsachsen">Fachberatung Landkreis Nordsachsen</option>
                  <option value="Landkreis Leipzig">Fachberatung Landkreis Leipzig</option>
                </SelectField>

                <TextField
                  label="Anzahl der Beratungen insgesamt"
                  type="number"
                  name="totalConsultations"
                  value={form.totalConsultations}
                  onChange={handleChange}
                  min={0}
                />
              </div>

              {/* Termine */}
              <div className="mt-6 space-y-4">
                {form.consultationAppointments.length === 0 ? (
                  <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-600">
                    Noch keine Beratungstermine hinzugefügt.
                  </div>
                ) : (
                  form.consultationAppointments.map((appointment, index) => (
                    <div key={index} className="rounded-xl border border-gray-200 bg-white p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold text-gray-900">Termin #{index + 1}</div>
                        <button
                          type="button"
                          onClick={() => removeConsultation(index)}
                          className="text-sm font-semibold text-red-600 hover:text-red-700"
                        >
                          Löschen
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className={labelCls}>Datum</label>
                          <input
                            type="date"
                            value={appointment.date || ""}
                            onChange={(e) => handleConsultationChange(index, "date", e.target.value)}
                            className={inputCls}
                          />
                        </div>

                        <SelectField
                          label="Durchführungsart"
                          value={appointment.type || ""}
                          onChange={(e) => handleConsultationChange(index, "type", e.target.value)}
                        >
                          <option value="">Bitte wählen</option>
                          <option value="persönlich">Persönlich</option>
                          <option value="video">Video</option>
                          <option value="telefon">Telefon</option>
                          <option value="aufsuchend">Aufsuchend</option>
                          <option value="schriftlich">Schriftlich</option>
                        </SelectField>

                        <SelectField
                          label="Durchführungsort"
                          value={appointment.location || ""}
                          onChange={(e) => handleConsultationChange(index, "location", e.target.value)}
                        >
                          <option value="">Bitte wählen</option>
                          <option value="Leipzig Stadt">Leipzig Stadt</option>
                          <option value="Leipzig Land">Leipzig Land</option>
                          <option value="Nordsachsen">Nordsachsen</option>
                        </SelectField>

                        <div className="sm:col-span-2">
                          <TextAreaField
                            label="Notizen"
                            rows={2}
                            value={appointment.notes || ""}
                            onChange={(e) => handleConsultationChange(index, "notes", e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          {/* 3) Gewalttaten */}
          <section className={cardCls}>
            <div className={cardInner}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Gewalttaten</h2>
                  <p className="text-sm text-gray-600 mt-1">Ein oder mehrere Gewaltfälle erfassen.</p>
                </div>
                <button
                  type="button"
                  onClick={addViolenceCase}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"
                >
                  + Weitere Gewalttat
                </button>
              </div>

              <div className="space-y-5">
                {form.violenceCases.map((v, i) => (
                  <div key={i} className="rounded-xl border border-gray-200 bg-white p-4 relative">
                    {form.violenceCases.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeViolenceCase(i)}
                        className="absolute top-3 right-3 text-sm font-bold text-red-600 hover:text-red-700"
                        title="Entfernen"
                      >
                        ✕
                      </button>
                    )}

                    <div className="font-semibold text-gray-900 mb-3">Gewalttat #{i + 1}</div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <TextField
                        label="Alter zum Tatzeitpunkt"
                        value={v.ageAtIncident || ""}
                        onChange={(e) => handleViolenceChange(i, "ageAtIncident", e.target.value)}
                      />
                      <TextField
                        label="Zeitraum"
                        value={v.period || ""}
                        onChange={(e) => handleViolenceChange(i, "period", e.target.value)}
                      />
                      <TextField
                        label="Zahl der Vorfälle"
                        value={v.incidentCount || ""}
                        onChange={(e) => handleViolenceChange(i, "incidentCount", e.target.value)}
                      />
                      <TextField
                        label="Anzahl Täter:innen"
                        value={v.offenderCount || ""}
                        onChange={(e) => handleViolenceChange(i, "offenderCount", e.target.value)}
                      />
                    </div>

                    <div className="mt-5">
                      <div className={labelCls}>Art der Gewalt (Mehrfachauswahl)</div>
                      <div className="flex flex-wrap gap-2">
                        {violenceTypeOptions.map((type) => (
                          <PillCheckbox
                            key={type}
                            checked={(v.violenceTypes || []).includes(type)}
                            onChange={() => toggleViolenceType(i, type)}
                          >
                            {type}
                          </PillCheckbox>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <TextAreaField
                        label="Weitere Notizen"
                        rows={2}
                        value={v.notes || ""}
                        onChange={(e) => handleViolenceChange(i, "notes", e.target.value)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4) Folgen / Begleitungen / Verweise / Weitere Daten */}
          <section className={cardCls}>
            <div className={cardInner}>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Folgen & Weitere Daten</h2>

              {/* Psychisch */}
              <div className="mb-8">
                <div className="font-semibold text-gray-900 mb-2">Psychische Folgen</div>
                <div className="flex flex-wrap gap-2">
                  {psychOptions.map((type) => (
                    <PillCheckbox
                      key={type}
                      checked={form.psychologicalConsequences.includes(type)}
                      onChange={() => togglePsychologicalConsequence(type)}
                    >
                      {type}
                    </PillCheckbox>
                  ))}
                </div>
                <div className="mt-4">
                  <TextAreaField
                    label="Weitere psychische Folgen / Notizen"
                    rows={2}
                    name="psychologicalNotes"
                    value={form.psychologicalNotes || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Körperlich */}
              <div className="mb-8">
                <div className="font-semibold text-gray-900 mb-2">Körperliche Folgen</div>
                <div className="flex flex-wrap gap-2">
                  {physicalOptions.map((type) => (
                    <PillCheckbox
                      key={type}
                      checked={form.physicalConsequences.includes(type)}
                      onChange={() => togglePhysicalConsequence(type)}
                    >
                      {type}
                    </PillCheckbox>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">Dauerhafte körperliche Beeinträchtigung</div>
                    <div className="text-xs text-gray-600">Aktivieren, falls dauerhaft.</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.permanentPhysicalImpairment || false}
                    onChange={(e) => setForm({ ...form, permanentPhysicalImpairment: e.target.checked })}
                    className="h-5 w-5 accent-blue-600"
                  />
                </div>

                {form.permanentPhysicalImpairment && (
                  <div className="mt-4">
                    <TextAreaField
                      label="Infos zur dauerhaften Beeinträchtigung"
                      rows={2}
                      name="permanentImpairmentNotes"
                      value={form.permanentImpairmentNotes || ""}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>

              {/* Weitere Folgen */}
              <div className="mb-10">
                <div className="font-semibold text-gray-900 mb-2">Weitere Folgen</div>
                <div className="flex flex-wrap gap-2">
                  {otherOptions.map((type) => (
                    <PillCheckbox
                      key={type}
                      checked={(form.otherConsequencesList || []).includes(type)}
                      onChange={() => toggleOtherConsequence(type)}
                    >
                      {type}
                    </PillCheckbox>
                  ))}
                </div>
                <div className="mt-4">
                  <TextAreaField
                    label="Weitere Angaben / Notizen"
                    rows={3}
                    name="otherConsequences"
                    value={form.otherConsequences || ""}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Begleitungen */}
              <div className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-3">
                  <div>
                    <div className="font-semibold text-gray-900">Begleitungen</div>
                    <div className="text-sm text-gray-600">Anzahl je Institution eintragen.</div>
                  </div>
                  <div className="w-full sm:w-64">
                    <TextField
                      label="Anzahl Begleitungen insgesamt"
                      type="number"
                      min={0}
                      name="totalAccompaniments"
                      value={form.totalAccompaniments || ""}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {institutions.map((type) => (
                    <div key={type} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
                      <div className="flex-1 text-sm font-semibold text-gray-800">{type}</div>
                      <input
                        type="number"
                        min={0}
                        placeholder="0"
                        value={form.accompaniments?.[type] || ""}
                        onChange={(e) => setCountMapValue(type, "accompaniments", e.target.value)}
                        className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                      />
                    </div>
                  ))}
                </div>

                {(Number(form.accompaniments?.["Sonstige Einrichtungen oder Institutionen"]) || 0) > 0 && (
                  <div className="mt-4">
                    <TextAreaField
                      label="Sonstige Begleitungen – Details"
                      rows={2}
                      name="accompanimentOtherNotes"
                      value={form.accompanimentOtherNotes || ""}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>

              {/* Verweise */}
              <div className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-3">
                  <div>
                    <div className="font-semibold text-gray-900">Verweise</div>
                    <div className="text-sm text-gray-600">Anzahl je Institution eintragen.</div>
                  </div>
                  <div className="w-full sm:w-64">
                    <TextField
                      label="Anzahl Verweise insgesamt"
                      type="number"
                      min={0}
                      name="totalReferrals"
                      value={form.totalReferrals || ""}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {institutions.map((type) => (
                    <div key={type} className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
                      <div className="flex-1 text-sm font-semibold text-gray-800">{type}</div>
                      <input
                        type="number"
                        min={0}
                        placeholder="0"
                        value={form.referrals?.[type] || ""}
                        onChange={(e) => setCountMapValue(type, "referrals", e.target.value)}
                        className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
                      />
                    </div>
                  ))}
                </div>

                {(Number(form.referrals?.["Sonstige Einrichtungen oder Institutionen"]) || 0) > 0 && (
                  <div className="mt-4">
                    <TextAreaField
                      label="Sonstige Verweise – Details"
                      rows={2}
                      name="referralOtherNotes"
                      value={form.referralOtherNotes || ""}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>

              {/* Weitere Daten */}
              <div>
                <div className="font-semibold text-gray-900 mb-3">Weitere Daten</div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <SelectField label="Informationsquelle" name="infoSource" value={form.infoSource} onChange={handleChange}>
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
                  </SelectField>

                  <TextField
                    label="Dolmetschungen (Stunden)"
                    type="number"
                    min={0}
                    name="interpreterHours"
                    value={form.interpreterHours || ""}
                    onChange={handleChange}
                  />
                </div>

                {form.infoSource === "Andere Quelle" && (
                  <div className="mt-4">
                    <TextAreaField
                      label="Andere Quelle (Details)"
                      rows={2}
                      name="infoSourceOther"
                      value={form.infoSourceOther || ""}
                      onChange={handleChange}
                    />
                  </div>
                )}

                {Number(form.interpreterHours) > 0 && (
                  <div className="mt-4">
                    <TextField
                      label="Sprache(n) der Dolmetschung"
                      name="interpreterLanguages"
                      value={form.interpreterLanguages || ""}
                      onChange={handleChange}
                      placeholder="z.B. Arabisch, Englisch"
                    />
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Sticky action bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur border-t border-gray-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate("/cases")}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Speichern
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}