import express from "express";
import { getStatistics, savePreset, getPreset, listPresets } from "../controllers/statsController.js";

const router = express.Router();

router.post("/statistics", getStatistics);
router.post("/preset", savePreset);
router.get("/preset/:presetId", getPreset);
router.get("/presets", listPresets);

export default router;
