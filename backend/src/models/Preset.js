import mongoose from "mongoose";

const presetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }, // null => global
  isShared: { type: Boolean, default: false },
  filters: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true });

export default mongoose.model("Preset", presetSchema);
