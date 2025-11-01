const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./database.sqlite");

// Create table if not exists
db.run(`CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  description TEXT,
  priority TEXT,
  due_date TEXT
)`);

// 👉 POST: Add a new task
router.post("/add", (req, res) => {
  const { title, description, priority, due_date } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const query = `INSERT INTO tasks (title, description, priority, due_date)
                 VALUES (?, ?, ?, ?)`;
  db.run(query, [title, description, priority, due_date], function (err) {
    if (err) {
      console.error("❌ Error adding task:", err.message);
      res.status(500).json({ error: "Failed to add task" });
    } else {
      res.json({ message: "Task added successfully", taskId: this.lastID });
    }
  });
});

// 👉 GET: Fetch all tasks
router.get("/tasks", (req, res) => {
  db.all(`SELECT * FROM tasks ORDER BY id DESC`, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// 👉 GET: Simple insight message
router.get("/", (req, res) => {
  db.get(`SELECT COUNT(*) as total FROM tasks`, (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: `You have ${row.total} tasks in total.` });
  });
});

module.exports = router;
