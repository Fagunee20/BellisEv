import Case from "../models/Fall.js";
import { exportToCSV, exportToXLSX } from "../utils/exportUtils.js";

/**
 * List cases with optional filters
 */
export async function getAllCases(req, res) {
  try {
    const q = {};
    if (req.query.alias) q.alias = { $regex: req.query.alias, $options: "i" };
    if (req.query.beratung) q["beratung.beratungsstelle"] = req.query.beratung;
    const cases = await Case.find(q).sort({ createdAt: -1 }).limit(2000);
    res.json(cases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * Create new case
 */
export async function createCase(req, res) {
  try {
    const payload = { ...req.body, createdBy: req.user ? req.user._id : undefined };
    const c = new Case(payload);
    await c.save();
    res.status(201).json(c);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

/**
 * Get case by ID
 */
export async function getCaseById(req, res) {
  try {
    const c = await Case.findById(req.params.id);
    if (!c) return res.status(404).json({ error: "Case not found" });
    res.json(c);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * Update case by ID
 */
export async function updateCase(req, res) {
  try {
    const { id } = req.params;
    const updates = req.body;

    const existingCase = await Case.findById(id);
    if (!existingCase) return res.status(404).json({ error: "Case not found" });

    // Merge updates
    Object.keys(updates).forEach(key => {
      existingCase[key] = updates[key]; // works for primitives, nested objects, arrays
    });

    await existingCase.save(); // triggers validation
    res.json(existingCase);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

/**
 * Delete case
 */
export async function deleteCase(req, res) {
  try {
    const deleted = await Case.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Case not found" });
    res.json({ message: "deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * Export cases as CSV or XLSX
 */
export async function exportCases(req, res) {
  try {
    const allCases = await Case.find().lean();
    const sanitized = allCases.map(c => ({
      _id: c._id,
      alias: c.alias,
      rollePerson: c.rollePerson,
      alter: c.alter,
      geschlechtsidentitaet: c.geschlechtsidentitaet,
      sexualitaet: c.sexualitaet,
      wohnort: c.wohnort,
      staat: c.staat,
      beruf: c.beruf,
      createdAt: c.createdAt ? new Date(c.createdAt).toISOString() : "",
      updatedAt: c.updatedAt ? new Date(c.updatedAt).toISOString() : ""
    }));

    const format = req.query.format || "csv";
    if (format === "xlsx") {
      const buffer = exportToXLSX(sanitized);
      res.setHeader("Content-Disposition", "attachment; filename=faelle.xlsx");
      res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      return res.send(buffer);
    } else {
      const csv = exportToCSV(sanitized);
      res.setHeader("Content-Disposition", "attachment; filename=faelle.csv");
      res.setHeader("Content-Type", "text/csv");
      return res.send(csv);
    }

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
