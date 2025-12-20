// backend/src/models/DynamicField.js
import mongoose from "mongoose";

const dynamicFieldSchema = new mongoose.Schema({
  name: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, enum: ["text","number","select","multiselect","boolean","date"], required: true },
  options: [String],
  category: { type: String, enum: ["anfrage","fall","beratung","gewalt","folge","verweis"], required: true },
  required: { type: Boolean, default: false },
  visible: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  defaultValue: mongoose.Schema.Types.Mixed,
  validation: { min: Number, max: Number, regex: String }
}, { timestamps: true });

const DynamicField = mongoose.model("DynamicField", dynamicFieldSchema);

export default DynamicField;   // ✅ Use default export
