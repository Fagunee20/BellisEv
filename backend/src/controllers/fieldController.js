// backend/src/controllers/fieldController.js
import DynamicField from "../models/DynamicField.js";

// GET fields by category
export const getFieldsByCategory = async (req, res) => {
  try {
    const fields = await DynamicField.find({ category: req.params.category, visible: true }).sort({ order: 1 });
    res.json(fields);
  } catch (err) {
    res.status(500).json({ message: "Fehler beim Abrufen der Felder", error: err.message });
  }
};

// CREATE a new field
export const createField = async (req, res) => {
  try {
    const field = await DynamicField.create(req.body);
    res.status(201).json(field);
  } catch (err) {
    res.status(400).json({ message: "Fehler beim Erstellen des Feldes", error: err.message });
  }
};

// UPDATE a field by ID
export const updateField = async (req, res) => {
  try {
    const field = await DynamicField.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!field) return res.status(404).json({ message: "Feld nicht gefunden" });
    res.json(field);
  } catch (err) {
    res.status(400).json({ message: "Fehler beim Aktualisieren des Feldes", error: err.message });
  }
};

// DELETE a field by ID
export const deleteField = async (req, res) => {
  try {
    const deletedField = await DynamicField.findByIdAndDelete(req.params.id);
    if (!deletedField) return res.status(404).json({ message: "Feld nicht gefunden" });
    res.json({ message: "Feld gelöscht" });
  } catch (err) {
    res.status(400).json({ message: "Fehler beim Löschen des Feldes", error: err.message });
  }
};
