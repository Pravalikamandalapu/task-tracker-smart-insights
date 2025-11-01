const db = require('./db');

function createTask({ title, description, priority='Medium', due_date, status='Open' }) {
  const stmt = db.prepare('INSERT INTO tasks (title, description, priority, due_date, status) VALUES (?,?,?,?,?)');
  const info = stmt.run(title, description || '', priority, due_date, status);
  return getTaskById(info.lastInsertRowid);
}

function getTaskById(id) {
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
}

function queryTasks() {
  return db.prepare('SELECT * FROM tasks ORDER BY due_date ASC').all();
}

function updateTask(id, { status, priority }) {
  const task = getTaskById(id);
  if (!task) return null;
  const stmt = db.prepare('UPDATE tasks SET status=?, priority=? WHERE id=?');
  stmt.run(status || task.status, priority || task.priority, id);
  return getTaskById(id);
}

module.exports = { createTask, getTaskById, queryTasks, updateTask };
