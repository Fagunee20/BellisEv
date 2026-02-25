import mongoose from "mongoose";

const anfrageSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Anfrage details
    wie: {
      type: String,
      enum: ["Telefon", "E-Mail", "Persönlich"],
      required: true,
    },

    datumAnfrage: { type: Date, required: true },

    // ✅ Keep enum + store custom value separately
    anfrageAus: {
      type: String,
      enum: ["Leipzig Stadt", "Leipzig Land", "Nordsachsen", "Sachsen", "Andere"],
      required: true,
    },
    anfrageAusOther: { type: String, trim: true },

    werHatAngefragt: {
      type: String,
      enum: ["F", "A", "B", "anonym", "qB", "qF", "qA", "queer anonym", "FfB", "AfB", "FFqB", "AfqB"],
      required: true,
    },

    artDerAnfrage: {
      type: String,
      enum: [
        "medizinische Soforthilfe",
        "Vertrauliche Spurensicherung",
        "Beratungsbedarf",
        "zu Rechtlichem",
        "Sonstiges",
      ],
      required: true,
    },

    // Termin
    terminVergeben: { type: Boolean, default: false },
    terminDatum: Date,

    // ✅ Keep enum + store custom value separately
    terminOrt: {
      type: String,
      enum: ["Leipzig Stadt", "Leipzig Land", "Nordsachsen", "Andere"],
    },
    terminOrtOther: { type: String, trim: true },

    // Zusatzfelder
    notizen: String,
    dolmetscherStunden: Number,
    dolmetscherSprachen: [String],
  },
  { timestamps: true }
);

// ✅ Optional: enforce required "Other" text when "Andere" is chosen
anfrageSchema.pre("validate", function (next) {
  if (this.anfrageAus === "Andere" && !this.anfrageAusOther) {
    this.invalidate("anfrageAusOther", "Bitte Ort angeben (Anfrage aus = Andere).");
  }
  if (this.anfrageAus !== "Andere") {
    this.anfrageAusOther = undefined;
  }

  if (this.terminVergeben) {
    if (this.terminOrt === "Andere" && !this.terminOrtOther) {
      this.invalidate("terminOrtOther", "Bitte Termin-Ort angeben (Termin Ort = Andere).");
    }
    if (this.terminOrt !== "Andere") {
      this.terminOrtOther = undefined;
    }
  } else {
    this.terminDatum = undefined;
    this.terminOrt = undefined;
    this.terminOrtOther = undefined;
  }

  next();
});

const Anfrage = mongoose.model("Anfrage", anfrageSchema);
export default Anfrage;