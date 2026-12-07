
import express from "express";

// Import the register function from the controller
import { registerUser, login, getCurrentUser } from "../controllers/userController.js";
import {authMiddleware} from "../middleware/auth.js"

const router = express.Router();

// When a POST request hits /register, Express will run the registerUser function
// POST /api/users/register
router.post("/register", registerUser);

// POST /api/users/login - Authenticate a user
router.post("/login", login);

// GET /api/users/current - Get the currently authenticated user
//The backend verifies authentication before allowing access to a route.
router.get("/current", authMiddleware, getCurrentUser);

export default router;