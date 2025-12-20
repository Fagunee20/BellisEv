import Inquiry from "../models/Anfrage.js";

export async function createInquiry(req, res) {
  try {
    const payload = { ...req.body, createdBy: req.user ? req.user._id : undefined };

    // Basic validation
    if (!payload.wie || !payload.datumAnfrage || !payload.artDerAnfrage) {
      return res.status(400).json({ error: "Pflichtfelder fehlen" });
    }
    if (payload.terminVergeben && !payload.terminDatum) {
      return res.status(400).json({ error: "Termin-Datum fehlt" });
    }

    const i = new Inquiry(payload);
    await i.save();
    res.status(201).json(i);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function getInquiries(req, res) {
  try {
    const q = {};
    if (req.query.date) q.datumAnfrage = new Date(req.query.date);

    const items = await Inquiry.find(q).sort({ datumAnfrage: -1 }).limit(1000);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

