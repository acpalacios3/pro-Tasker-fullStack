import 'dotenv/config'
import express from 'express'
import mongoose from "mongoose";
import './config/connection.js'
import userRoutes from "./routes/userRoutes.js";
import projectRoutes from "./routes/projectRoutes.js"
import taskRoutes from "./routes/taskRoutes.js"
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

// setup cors options with origins
// let allowedOrigins = {
//   origin: [
//   "http://localhost:5173",
//    process.env.CLIENT_ORIGIN
// ]
// }

// setup cors options with origins
let allowedOrigins = {
  origin: process.env.CLIENT_ORIGIN
}

// configure cors as a middleware
app.use(cors(allowedOrigins));

app.use(express.json());

// User routes
app.use("/api/users", userRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api", taskRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to our Pro tasker Full Stack - BACKEND!");
});

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));