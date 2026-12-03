
import express from "express";

// Import the register function from the controller
import { registerUser, login } from "../controllers/userController.js";

const router = express.Router();

// When a POST request hits /register, Express will run the registerUser function
// POST /api/users/register
router.post("/register", registerUser);

// POST /api/users/login - Authenticate a user
router.post("/login", login);

export default router;