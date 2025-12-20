// backend/src/routes/fieldRoutes.js
import express from "express";
import { getFieldsByCategory, createField, updateField, deleteField } from "../controllers/fieldController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { adminOnly,baseOnly } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/:category", requireAuth, baseOnly, getFieldsByCategory);
router.post("/", requireAuth, adminOnly, createField);
router.put("/:id", requireAuth, adminOnly, updateField);
router.delete("/:id", requireAuth, adminOnly, deleteField);


// ✅ default export
export default router;
