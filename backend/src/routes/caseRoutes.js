import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { 
  getAllCases, 
  createCase, 
  getCaseById, 
  updateCase,   
  deleteCase, 
  exportCases 
} from "../controllers/fallController.js";

const router = express.Router();

router.get("/", requireAuth, getAllCases);
router.post("/new", requireAuth, createCase);
router.get("/export", requireAuth, exportCases);
router.get("/:id", requireAuth, getCaseById);
router.put("/:id", requireAuth, updateCase); // <-- add this
router.delete("/:id", requireAuth, deleteCase);

export default router;
