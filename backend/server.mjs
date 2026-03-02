import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import todoRoutes from "./routes/todoRoutes.mjs";

// Load environment variables
dotenv.config({ path: ".env.development" });
dotenv.config(); // Fallback to .env if it exists

const app = express();

// Allowed origins (Netlify frontend + local dev)
const allowedOrigins = [
  "https://todolist-frontend-subhasri.netlify.app",
  process.env.FRONTEND_URL,
  "http://localhost:3000",
].filter(Boolean);

// Middlewares
app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like mobile apps, curl, Postman)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS: " + origin));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());
// MongoDB Connection
const mongoURI = process.env.MONGO_URI || "mongodb+srv://sarumugasamysubhasri655_db_user:Subhasri2006@cluster0.dzfqfzb.mongodb.net/?appName=Cluster0";

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Connected to MongoDB:", mongoURI))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/todos", todoRoutes);

// Start Server
app.listen(5000, "0.0.0.0", () => {
  console.log("Server running");
});
