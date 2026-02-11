import Fall from "../models/Fall.js";
import Preset from "../models/Preset.js";

// -----------------------------
// GET STATISTICS
// -----------------------------
export const getStatistics = async (req, res) => {
  try {
    const { filter = {}, presetId } = req.body;

    let filters = { ...filter };

    // Load preset if provided
    if (presetId) {
      const preset = await Preset.findById(presetId).lean();
      if (preset && preset.filters) {
        filters = { ...filters, ...preset.filters };
      }
    }

    // Helper: only add non-empty filters
    const match = { active: true };

    const addFilter = (key, value) => {
      if (value !== undefined && value !== null && value !== "") {
        match[key] = value;
      }
    };

    // Role, Gender, Residence, Nationality, Consultation Office
    addFilter("role", filters.role);
    addFilter("genderIdentity", filters.genderIdentity);
    addFilter("residence", filters.residence);
    addFilter("nationality", filters.nationality);
    addFilter("consultationOffice", filters.consultationOffice);

    // Date range filter
    if ((filters.startDate && filters.startDate !== "") || (filters.endDate && filters.endDate !== "")) {
      match.createdAt = {};
      if (filters.startDate && filters.startDate !== "") match.createdAt.$gte = new Date(filters.startDate);
      if (filters.endDate && filters.endDate !== "") match.createdAt.$lte = new Date(filters.endDate);
      if (Object.keys(match.createdAt).length === 0) delete match.createdAt;
    }

    // Age range filter
    if ((filters.ageMin && filters.ageMin !== "") || (filters.ageMax && filters.ageMax !== "")) {
      match.age = {};
      if (filters.ageMin && filters.ageMin !== "") match.age.$gte = Number(filters.ageMin);
      if (filters.ageMax && filters.ageMax !== "") match.age.$lte = Number(filters.ageMax);
      if (Object.keys(match.age).length === 0) delete match.age;
    }

    // Run aggregation
    const statsArray = await Fall.aggregate([
      { $match: match },
      {
        $facet: {
          total: [{ $count: "value" }],
          byResidence: [
            { $group: { _id: "$residence", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
          ],
          byNationality: [
            { $group: { _id: "$nationality", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
          ],
          byGenderIdentity: [
            { $group: { _id: "$genderIdentity", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
          ],
          byAge: [
            { $group: { _id: "$age", count: { $sum: 1 } } },
            { $sort: { _id: 1 } },
          ],
        },
      },
    ]);

    const stats = statsArray[0] || {};

    // Helper to convert aggregation result to object
    const format = (group) => {
      const result = {};
      if (!group) return result;
      group.forEach((item) => {
        result[item._id || "Unbekannt"] = item.count;
      });
      return result;
    };

    res.json({
      gesamt: stats.total?.[0]?.value || 0,
      wohnort: format(stats.byResidence),
      nationalitaet: format(stats.byNationality),
      geschlechtsidentitaet: format(stats.byGenderIdentity),
      alter: format(stats.byAge),
    });
  } catch (err) {
    console.error("STATISTICS ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
// -----------------------------
// SAVE PRESET
// -----------------------------
export const savePreset = async (req, res) => {
  try {
    const { name, filters, isShared = false, ownerUserId } = req.body;

    const preset = new Preset({
      name,
      ownerUserId: ownerUserId || null,
      isShared,
      filters,
    });

    await preset.save();
    res.status(201).json(preset);
  } catch (err) {
    console.error("PRESET SAVE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// -----------------------------
// GET PRESET
// -----------------------------
export const getPreset = async (req, res) => {
  try {
    const { presetId } = req.params;
    const preset = await Preset.findById(presetId).lean();
    if (!preset) return res.status(404).json({ error: "Preset not found" });
    res.json(preset);
  } catch (err) {
    console.error("PRESET GET ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// -----------------------------
// LIST PRESETS
// -----------------------------
export const listPresets = async (req, res) => {
  try {
    const { userId } = req.query;

    const presets = await Preset.find({
      $or: [{ ownerUserId: userId }, { isShared: true }],
    }).lean();

    res.json(presets);
  } catch (err) {
    console.error("PRESET LIST ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
