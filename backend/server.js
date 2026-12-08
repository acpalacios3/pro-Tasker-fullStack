import 'dotenv/config'
import express from 'express'
import mongoose from "mongoose";
import './config/connection.js'
import userRoutes from "./routes/userRoutes.js";
import projectRoutes from "./routes/projectRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"
import cors from "cors";

const app = express();

// allow requests from the frontend
const allowedOrigins = [
  "http://localhost:5173",
  "https://pro-tasker-fullstack-1-z86b.onrender.com"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  }
}));

const PORT = process.env.PORT || 3001;

app.use(express.json());

// User routes
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to our Pro tasker Full Stack - BACKEND!");
});

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));