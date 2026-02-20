import Preset from "../models/Preset.js";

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
