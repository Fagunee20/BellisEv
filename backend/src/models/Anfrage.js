import mongoose from "mongoose";

const anfrageSchema = new mongoose.Schema({
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // Anfrage details
  wie: { type: String, enum: ["Telefon", "E-Mail", "Persönlich"], required: true },
  datumAnfrage: { type: Date, required: true },
  anfrageAus: { type: String, enum: ["Leipzig Stadt", "Leipzig Land", "Nordsachsen", "Sachsen", "andere"], required: true },
  werHatAngefragt: {
    type: String,
    enum: ["F","A","B","anonym","qB","qF","qA","queer anonym","FfB","AfB","FFqB","AfqB"],
    required: true
  },
  artDerAnfrage: { 
    type: String, 
    enum: ["medizinische Soforthilfe","Vertrauliche Spurensicherung","Beratungsbedarf","zu Rechtlichem","Sonstiges"],
    required: true
  },

  // Termin
  terminVergeben: { type: Boolean, default: false },
  terminDatum: Date,
  terminOrt: { type: String, enum: ["Leipzig Stadt", "Leipzig Land", "Nordsachsen"] },

  // Zusatzfelder
  notizen: String,
  dolmetscherStunden: Number,
  dolmetscherSprachen: [String],

}, { timestamps: true });

const Anfrage = mongoose.model("Anfrage", anfrageSchema);
export default Anfrage;
