import express from "express";
import { requireAuth } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/roleMiddleware.js";
import { getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/userController.js";

const router = express.Router();

// Admin: view all users
router.get("/", requireAuth, adminOnly, getAllUsers);

// Admin or user: view own details
router.get("/:id", requireAuth, getUserById);

// Admin or user: update
router.put("/:id", requireAuth, adminOnly, updateUser);

// Admin only: delete
router.delete("/:id", requireAuth, adminOnly, deleteUser);

export default router;
