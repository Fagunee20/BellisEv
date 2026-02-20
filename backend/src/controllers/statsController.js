// backend/src/controllers/statsController.js
import Fall from "../models/Fall.js";
import Preset from "../models/Preset.js";
import { defaultFilters } from "../models/Filter.js";

export const getStatistics = async (req, res) => {
  try {
    const { filter = {}, presetId } = req.body;

    let appliedFilters = { ...defaultFilters };

    // 1) If preset selected → use preset filters
    if (presetId) {
      const preset = await Preset.findById(presetId).lean();
      if (!preset) return res.status(404).json({ error: "Preset nicht gefunden" });

      appliedFilters = { ...defaultFilters, ...(preset.filters || {}) };
    } else {
      // 2) Otherwise use UI filters
      appliedFilters = { ...defaultFilters, ...(filter || {}) };
    }

    // Build MongoDB match query
    const match = { active: true };

    const addFilter = (key, value) => {
      if (value !== undefined && value !== null && value !== "") {
        match[key] = value;
      }
    };

    addFilter("role", appliedFilters.role);
    addFilter("genderIdentity", appliedFilters.genderIdentity);
    addFilter("residence", appliedFilters.residence);
    addFilter("nationality", appliedFilters.nationality);

    // Zeitraum filter uses createdAt
    if (appliedFilters.zeitraum?.start || appliedFilters.zeitraum?.end) {
      match.createdAt = {};
      if (appliedFilters.zeitraum.start) match.createdAt.$gte = new Date(appliedFilters.zeitraum.start);
      if (appliedFilters.zeitraum.end) match.createdAt.$lte = new Date(appliedFilters.zeitraum.end);
    }

    const statsArray = await Fall.aggregate([
      { $match: match },
      {
        $facet: {
          total: [{ $count: "value" }],
          byResidence: [
            { $group: { _id: "$residence", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
          ],
          byNationality: [
            { $group: { _id: "$nationality", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
          ],
          byGenderIdentity: [
            { $group: { _id: "$genderIdentity", count: { $sum: 1 } } },
            { $sort: { count: -1 } }
          ]
        }
      }
    ]);

    const stats = statsArray[0] || {};

    const toObject = (items) => {
      const obj = {};
      (items || []).forEach((i) => {
        obj[i._id || "Unbekannt"] = i.count;
      });
      return obj;
    };

    return res.json({
      gesamt: stats.total?.[0]?.value || 0,
      wohnort: toObject(stats.byResidence),
      nationalitaet: toObject(stats.byNationality),
      geschlechtsidentitaet: toObject(stats.byGenderIdentity)
    });
  } catch (err) {
    console.error("STATISTICS ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};