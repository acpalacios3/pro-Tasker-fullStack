import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createTask, getProjectTasks, getTask, updateTask, deleteTask } from "../controllers/taskController.js";

const router = express.Router();

// Protect all task routes
router.use(authMiddleware);

// POST - Create a task inside a Project
router.post("/projects/:projectId/tasks", createTask);

// Get all tasks belonging to a project
router.get("/projects/:projectId/tasks", getProjectTasks);

// Get a specific task
router.get("/projects/:projectId/tasks/:taskId", getTask);

// Update a task
router.put("/projects/:projectId/tasks/:taskId", updateTask);

// Delete a task
router.delete("/projects/:projectId/tasks/:taskId", deleteTask);

export default router;