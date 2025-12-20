import mongoose from "mongoose";

const eingabecShema = new mongoose.Schema({
  type: { type: String, enum: ["ANFRAGE","FALL"], default: "ANFRAGE" },
  date: { type: Date, required: true },
  contactMethod: { type: String, enum: ["PHONE","EMAIL","IN_PERSON","OTHER"], default: "PHONE" },
  clientInfo: { type: mongoose.Schema.Types.Mixed, default: {} },
  handledBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  caseId: { type: mongoose.Schema.Types.ObjectId, ref: "Case" }
}, { timestamps: true });

export default mongoose.model("Eingabe", eingabeSchema);
