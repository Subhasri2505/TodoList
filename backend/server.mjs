import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import todoRoutes from "./routes/todoRoutes.mjs";

// Load environment variables
dotenv.config({ path: ".env.development" });
dotenv.config(); // Fallback to .env if it exists

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
require("dotenv").config();
// MongoDB Connection
//const mongoURI = process.env.MONGO_URI || "mongodb+srv://sarumugasamysubhasri655_db_user:Subhasri2006@cluster0.dzfqfzb.mongodb.net/?appName=Cluster0";

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB:", mongoURI))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/todos", todoRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running `)
);
