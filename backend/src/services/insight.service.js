// backend/src/services/insight.service.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, '..', '..', 'db', 'task_tracker.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('SQLite connection error:', err.message);
  } else {
    console.log('Connected to SQLite at', dbPath);
  }
});

// Ensure table exists (safety - will create table if missing)
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    priority TEXT DEFAULT 'Medium',
    due_date TEXT,
    status TEXT DEFAULT 'Open'
  )
`);

function allRows(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

async function getInsights() {
  try {
    const rows = await allRows('SELECT id, title, priority, due_date, status FROM tasks');

    if (!rows || rows.length === 0) {
      return { message: 'No tasks found.' };
    }

    const total = rows.length;
    const high = rows.filter(r => r.priority === 'High').length;
    const medium = rows.filter(r => r.priority === 'Medium').length;
    const low = rows.filter(r => r.priority === 'Low').length;

    // due soon = within next 3 days (including today)
    const now = new Date();
    const dueSoon = rows.filter(r => {
      if (!r.due_date) return false;
      const d = new Date(r.due_date);
      const diffDays = Math.ceil((d - now) / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 3;
    }).length;

    // Dominant priority
    const counts = { High: high, Medium: medium, Low: low };
    const dominant = Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));

    const summary = `You have ${total} tasks — ${high} High, ${medium} Medium, ${low} Low. ${dueSoon} due soon. Most tasks are ${dominant} priority.`;

    return {
      total,
      priorityCount: counts,
      dueSoon,
      summary
    };
  } catch (err) {
    console.error('Insight service error:', err && err.message ? err.message : err);
    throw err;
  }
}

module.exports = { getInsights };
