import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createTask, getProjectTasks } from "../controllers/taskController.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

// POST - Create a task inside a Project
router.post("/projects/:projectId/tasks", createTask);

// Get all tasks belonging to a project
router.get("/projects/:projectId/tasks", getProjectTasks);

export default router;