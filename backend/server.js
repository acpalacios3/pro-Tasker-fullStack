import 'dotenv/config'
import express from 'express'
import mongoose from "mongoose";
import './config/connection.js'
import userRoutes from "./routes/userRoutes.js"


const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// User routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to our Pro tasker Full Stack - BACKEND!");
});

app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));