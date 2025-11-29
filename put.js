const express = require('express');
const router = express.Router();

const tasks = require('./data'); 


router.put('/tasks/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  task.title = title;
  task.description = description;

  res.status(200).json(task);
});

module.exports = router;