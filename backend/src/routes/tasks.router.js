const express = require('express');
const router = express.Router();
const taskService = require('../services/task.service');

router.post('/', (req, res) => {
  try {
    const { title, description, priority, due_date, status } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });
    const task = taskService.createTask({ title, description, priority, due_date, status });
    res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.get('/', (req, res) => {
  try {
    const tasks = taskService.queryTasks();
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.patch('/:id', (req, res) => {
  try {
    const id = Number(req.params.id);
    const updated = taskService.updateTask(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
