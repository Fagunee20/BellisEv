import express from "express";
import { getPresets, createPreset, seedPresets } from "../controllers/presetController.js";
const router = express.Router();
router.get("/", getPresets);
router.post("/", createPreset);
router.post("/seed", seedPresets);
export default router;
