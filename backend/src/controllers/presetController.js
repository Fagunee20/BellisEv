import Preset from "../models/Preset.js";

export async function getPresets(req, res) {
  try {
    const presets = await Preset.find().sort({ name: 1 });
    res.json(presets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function createPreset(req, res) {
  try {
    const p = new Preset(req.body);
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function seedPresets(req, res) {
  const seed = [
    { name: "Rollen (Default)", ownerUserId: null, isShared: true, filters: { type: "rolle", values: ["Betroffene:r", "Angehörige:r", "Fachkraft"] } },
    { name: "Geschlechtsidentitäten (Default)", ownerUserId: null, isShared: true, filters: { type: "geschlecht", values: ["cis weiblich","cis männlich","trans weiblich","trans männlich","trans nicht binär","inter","agender","divers","keine Angabe"] } }
  ];
  try {
    await Preset.deleteMany();
    const created = await Preset.insertMany(seed);
    res.json({ message: "seeded", created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
