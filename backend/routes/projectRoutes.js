import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createProject } from "../controllers/projectController.js";

const router = express.Router();

// Protect all project routes
router.use(authMiddleware);

// POST /api/projects - Create a new Project
router.post("/", createProject);


export default router;