// src/services/db.js
import sqlite3 from "sqlite3";
import path from "path";
import { fileURLToPath } from "url";

// Determine current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to your database file
const dbPath = path.join(__dirname, "../../db/task_tracker.db");

// Connect to SQLite
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("❌ Failed to connect to SQLite database:", err.message);
  } else {
    console.log("✅ Connected to SQLite database at", dbPath);
  }
});

// Ensure the tasks table exists
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    priority TEXT,
    due_date TEXT,
    status TEXT
  )
`);

export default db;
