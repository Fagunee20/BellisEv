import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { createInquiry, getInquiries } from "../controllers/anfrageController.js";

const router = express.Router();

router.post("/new", requireAuth, createInquiry);
router.get("/", requireAuth, getInquiries);
export default router;
