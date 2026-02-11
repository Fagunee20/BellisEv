import mongoose from "mongoose";

const presetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }, // null = global
  isShared: { type: Boolean, default: false },
  filters: {
    zeitraum: { start: Date, end: Date },
    wohnort: String,
    geschlechtsidentitaet: String,
    alter: Number,
    nationalitaet: String
  }
}, { timestamps: true });

export default mongoose.model("Preset", presetSchema);
