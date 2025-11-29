const express = require('express');
const router = express.Router();

const tasks = require('./data'); 


router.post('/tasks', (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    description
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

module.exports = router;