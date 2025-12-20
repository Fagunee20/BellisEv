import express from "express";
import DynamicField from "../models/DynamicField.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", requireAuth, async (req, res) => {
  const fields = await DynamicField.find().sort({ createdAt: 1 });
  res.json(fields);
});

router.post("/", requireAuth, requireRole(["erweiterung","admin"]), async (req, res) => {
  try {
    const f = new DynamicField({ ...req.body, createdBy: req.user._id });
    await f.save();
    res.json(f);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
