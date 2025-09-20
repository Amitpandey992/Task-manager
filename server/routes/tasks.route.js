import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { TaskController } from "../controllers/task.controller.js";

const router = express.Router();

// Get all tasks with pagination and filtering
router.get("/", authenticateToken, TaskController.getAllTasks);

// Get task by ID
router.get("/:id", authenticateToken, TaskController.getTaskById);

// Create new task
router.post("/", authenticateToken, TaskController.createTask);

// Update task
router.put("/:id", authenticateToken, TaskController.updateTask);

// Delete task
router.delete("/:id", authenticateToken, TaskController.deleteTask);

// Update task status
router.patch("/:id/status", authenticateToken, TaskController.updateTaskStatus);

// Update task priority
router.patch(
    "/:id/priority",
    authenticateToken,
    TaskController.updateTaskPriority
);

export default router;
