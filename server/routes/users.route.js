import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { UserController } from "../controllers/user.controller.js";

const router = express.Router();

// Get all users (admin only)
router.get("/", authenticateToken, UserController.getAllUser);

// Get user by ID
router.get("/:id", authenticateToken, UserController.getUser);

export default router;
