// backend/src/models/Preset.js
import mongoose from "mongoose";

const presetSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    ownerUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    isShared: { type: Boolean, default: false },

    // Must match defaultFilters structure
    filters: {
      zeitraum: {
        start: { type: String, default: "" }, // keep as string (YYYY-MM-DD)
        end: { type: String, default: "" }
      },
      residence: { type: String, default: "" },
      nationality: { type: String, default: "" },
      genderIdentity: { type: String, default: "" },
      role: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

const Preset = mongoose.model("Preset", presetSchema);
export default Preset;