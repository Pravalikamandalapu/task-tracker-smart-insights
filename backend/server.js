const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const insightsRouter = require("./src/routes/insights.router.js");

const app = express(); // ✅ move this before using app
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database setup
const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
  } else {
    console.log("✅ Connected to SQLite database");
  }
});

// ✅ Mount router AFTER creating `app`
app.use("/api/insights", insightsRouter);

// Default route
app.get("/", (req, res) => {
  res.send("Task Tracker Smart Insights Backend is running ✅");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = db;
