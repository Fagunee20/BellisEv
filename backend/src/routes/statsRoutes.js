import express from "express";
import { getStatistics } from "../controllers/statsController.js";

const router = express.Router();
router.post("/cases", getStatistics);

export default router;
