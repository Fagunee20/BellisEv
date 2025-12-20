// controllers/statsController.js
import Fall from "../models/Fall.js";

export const getStatistics = async (req, res) => {
  try {
    const { filter = {} } = req.body;

    // Build query dynamically
    const query = { active: true }; // only active cases

    if (filter.zeitraum) {
      query.createdAt = {
        $gte: new Date(filter.zeitraum.start),
        $lte: new Date(filter.zeitraum.end)
      };
    }

    if (filter.wohnort) query.wohnort = filter.wohnort;
    if (filter.geschlechtsidentitaet) query.geschlechtsidentitaet = filter.geschlechtsidentitaet;
    if (filter.alter) query.alter = filter.alter;

    // Fetch all matching cases
    const cases = await Fall.find(query).lean();

    // Initialize stats object
    const stats = {
      gesamt: cases.length,
      wohnort: {},
      geschlechtsidentitaet: {},
      alter: {}
    };

    // Count values
    cases.forEach(fall => {
      if (fall.wohnort) stats.wohnort[fall.wohnort] = (stats.wohnort[fall.wohnort] || 0) + 1;
      if (fall.geschlechtsidentitaet) stats.geschlechtsidentitaet[fall.geschlechtsidentitaet] = (stats.geschlechtsidentitaet[fall.geschlechtsidentitaet] || 0) + 1;
      if (fall.alter) stats.alter[fall.alter] = (stats.alter[fall.alter] || 0) + 1;
    });

    res.json(stats);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
