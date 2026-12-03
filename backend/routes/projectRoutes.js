import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { createProject, getProjectsall, getProject, updateProject, deleteProject } from "../controllers/projectController.js";

const router = express.Router();

// Protect all project routes
router.use(authMiddleware);

// POST /api/projects - Create a new Project
router.post("/", createProject);

//GET /api/projects - GET all projects
router.get("/", getProjectsall);

//GET /api/projects/:id - GET projects by Id
router.get("/:id", getProject);

//PUT /api/projects/:id - update projects by Id
router.put("/:id", updateProject);

//DELETE /api/projects/:id - delete a projects by Id
router.delete("/:id", deleteProject);


export default router;