
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express from "express";
import "dotenv/config";
import cors from "cors";

import ConnectDb from "./Config/Db.js";
import BlogRouter from "./src/routes/BlogRoutes.js";

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://meta-blog-app-eta.vercel.app"
  ],
  credentials: true
}));

// Database connection middleware
app.use(async (req, res, next) => {
  try {
    await ConnectDb();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});

// Routes
app.use("/blogs", BlogRouter);

app.get("/", (req, res) => {
  res.send("Blog API is running!");
});

// Vercel serverless export
export default app;
