// models/Fall.js
import mongoose from "mongoose";

// ----------------------
// Consultation Appointment
// ----------------------
const consultationSchema = new mongoose.Schema({
  date: Date, // appointment date
  type: { type: String, enum: ["persönlich", "video", "telefon", "aufsuchend", "schriftlich"] },
  location: { type: String, enum: ["Leipzig Stadt", "Leipzig Land", "Nordsachsen"] },
  notes: String,

  // // New fields
  // requestDate: { type: Date, default: Date.now }, // when the consultation was requested
  // waitingTime: Number, // in days, automatically calculated
  // noAppointmentReason: { 
  //   type: String, 
  //   enum: ["We are not responsible", "No capacity available", null], 
  //   default: null 
  // }
}, { _id: false });


// ----------------------
// Violence Case
// ----------------------
const violenceSchema = new mongoose.Schema({
  ageAtIncident: Number,
  period: String,
  incidentCount: Number,
  offenderCount: Number,
  offenders: [String],
  violenceTypes: {
    type: [String],
    enum: [
      "sexuelle Belästigung",
      "Vergewaltigung",
      "sexueller Missbrauch",
      "digitale sexuelle Gewalt",
      "Andere"
    ]
  },
  location: {
    type: String,
    enum: ["Leipzig", "Leipzig Land", "Nordsachsen", "Sachsen", "Deutschland", "Ausland", "auf der Flucht", "im Herkunftsland", "keine Angabe"]
  },
  report: { type: String, enum: ["Ja", "Nein", "noch nicht entschieden", "keine Angabe"] },
  medical: { type: String, enum: ["Ja", "Nein", "keine Angabe"] },
  confidential: { type: String, enum: ["Ja", "Nein", "keine Angabe"] },
  affectedChildren: Number,
  directlyAffected: Number,
  notes: String
}, { _id: false });

// ----------------------
// Accompaniment / Referral
// ----------------------
const accompanimentTypes = [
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
  "Sonstige Einrichtungen oder Institutionen"
];

const accompanimentSchema = new mongoose.Schema({
  type: { type: String, enum: accompanimentTypes },
  count: Number
}, { _id: false });

const referralSchema = new mongoose.Schema({
  type: { type: String, enum: accompanimentTypes },
  count: Number
}, { _id: false });

// ----------------------
// Fall Schema
// ----------------------
const fallSchema = new mongoose.Schema({
  // Personenbezogene Daten
  alias: { type: String, required: true, trim: true, unique: true },
  role: { type: String, enum: ["Betroffene:r", "Angehörige:r", "Fachkraft"], required: true },
  age: Number,
  genderIdentity: { type: String, enum: ["cis weiblich","cis männlich","trans weiblich","trans männlich","trans nicht binär","inter","agender","divers","keine Angabe"] },
  sexuality: { type: String, enum: ["lesbisch","schwul","bisexuell","asexuell","heterosexuell","keine Angabe"] },
  residence: String,
  residenceDetail: String,
  nationality: { type: String, enum: ["deutsch", "nicht deutsch"] },
  nationalityDetail: String,
  occupation: { type: String, enum: ["arbeitslos","studierend","berufstätig","berentet","Azubi","berufsunfähig","keine Angabe"] },
  disability: Boolean,
  disabilityType: { type: String, enum: ["Form der Behinderung", "kognitiv", "körperlich"] },
  disabilityDegree: Number,
  notes: String,

  // Beratung
  consultationOffice: { 
    type: String, 
    enum: [
      "Queere Betroffene Stadt Leipzig",
      "Landkreis Nordsachsen",
      "Landkreis Leipzig"
    ] 
  },
  totalConsultations: Number,
  consultationAppointments: { type: [consultationSchema], default: [] },

  // Gewalt
  violenceCases: { type: [violenceSchema], default: [] },

  // Folgen der Gewalt
  psychologicalConsequences: {
    type: [String],
    enum: [
      "Depression",
      "Angststörung",
      "PTBS",
      "Burn-Out",
      "Schlafstörungen",
      "Sucht/Abhängigkeit",
      "Kommunikationsschwierigkeiten",
      "Vernachlässigung alltäglicher Dinge",
      "Andere Diagnose",
      "Keine Angabe"
    ]
  },
  psychologicalNotes: String,
  physicalConsequences: {
    type: [String],
    enum: ["Schmerzen","Lähmungen","Krankheit","Keine Angabe"]
  },
  permanentPhysicalImpairment: Boolean,
  permanentImpairmentNotes: String,
  otherConsequencesList: {
    type: [String],
    enum: [
      "Finanzielle Folgen",
      "Arbeitseinschränkung / Arbeitsunfähigkeit",
      "Verlust der Arbeitsstelle",
      "Soziale Isolation",
      "Suizidalität",
      "Keine Angabe"
    ]
  },
  otherConsequences: String,

  // Begleitungen / Verweise
  totalAccompaniments: Number,
  accompaniments: { type: [accompanimentSchema], default: [] },
  accompanimentOtherNotes: String,
  totalReferrals: Number,
  referrals: { type: [referralSchema], default: [] },
  referralOtherNotes: String,

  // Weitere Daten
  infoSource: {
    type: String,
    enum: [
      "Selbstmeldung über Polizei",
      "Private Kontakte",
      "Beratungsstellen",
      "Internet",
      "Ämter",
      "Gesundheitswesen",
      "Rechtsanwälte",
      "Andere Quelle",
      "Keine Angabe"
    ]
  },
  infoSourceOther: String,
  interpreterHours: Number,
  interpreterLanguages: String,

  // Meta
  active: { type: Boolean, default: true },
  dynamicData: { type: Map, of: mongoose.Schema.Types.Mixed }

}, { timestamps: true });


// Indexes
fallSchema.index({ alias: 1 });
fallSchema.index({ role: 1 });
fallSchema.index({ consultationOffice: 1 });

const Fall = mongoose.model("Fall", fallSchema);

// // Pre-save hook to calculate waitingTime for consultationAppointments
// fallSchema.pre("save", function (next) {
//   if (!this.consultationAppointments) return next();

//   this.consultationAppointments.forEach((app) => {
//     // Use requestDate or default to now
//     const requestDate = app.requestDate ? new Date(app.requestDate) : new Date();

//     if (app.date) {
//       // Appointment scheduled → calculate waiting time
//       app.waitingTime = Math.round((new Date(app.date) - requestDate) / (1000 * 60 * 60 * 24));
//       app.noAppointmentReason = undefined; // clear reason if appointment exists
//     } else if (app.noAppointmentReason === "No capacity available" && app.date) {
//       app.waitingTime = Math.round((new Date(app.date) - requestDate) / (1000 * 60 * 60 * 24));
//     } else {
//       app.waitingTime = null; // either "We are not responsible" or missing info
//     }
//   });

//   next();
// });

export default Fall;
