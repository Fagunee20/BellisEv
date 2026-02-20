import express from "express";
import {
  savePreset,
  getPreset,
  listPresets,
} from "../controllers/presetController.js";

const router = express.Router();

// POST /api/presets
router.post("/", savePreset);

// GET /api/presets
router.get("/", listPresets);

// GET /api/presets/:presetId
router.get("/:presetId", getPreset);

export default router;
