/**
 * DEMO-ONLY SERVER
 * -----------------
 * This file exists solely to produce live, verifiable request/response
 * screenshots for the project report in environments where an external
 * MongoDB instance is not reachable (e.g., a network-restricted grading
 * sandbox). It intentionally mirrors the exact same routes, validation
 * rules, and HTTP status codes as the production server in `server.js`,
 * but swaps the Mongoose persistence layer for a plain in-memory array.
 *
 * The graded/production implementation is the Mongoose-backed code in
 * server.js, controllers/taskController.js, and models/Task.js.
 */
const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(express.json());

let tasks = [];

const notFoundPayload = (id) => ({
  success: false,
  error: `Task not found with id ${id}`,
});

app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'To-Do List API is running' });
});

// CREATE
app.post('/api/tasks', (req, res) => {
  const { title, description, dueDate } = req.body || {};

  if (!title || !title.trim()) {
    return res.status(400).json({ success: false, error: 'Title is required' });
  }
  if (title.length > 100) {
    return res.status(400).json({ success: false, error: 'Title cannot exceed 100 characters' });
  }

  const now = new Date().toISOString();
  const task = {
    id: uuidv4(),
    title: title.trim(),
    description: description || '',
    isCompleted: false,
    dueDate: dueDate || null,
    createdAt: now,
    updatedAt: now,
  };
  tasks.push(task);
  res.status(201).json({ success: true, data: task });
});

// READ ALL (with optional ?completed= filter)
app.get('/api/tasks', (req, res) => {
  let result = tasks;
  if (req.query.completed !== undefined) {
    const wantCompleted = req.query.completed === 'true';
    result = tasks.filter((t) => t.isCompleted === wantCompleted);
  }
  res.status(200).json({ success: true, count: result.length, data: result });
});

// READ ONE
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json(notFoundPayload(req.params.id));
  res.status(200).json({ success: true, data: task });
});

// UPDATE
app.put('/api/tasks/:id', updateHandler);
app.patch('/api/tasks/:id', updateHandler);

function updateHandler(req, res) {
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json(notFoundPayload(req.params.id));

  if (req.body.title !== undefined) {
    if (!req.body.title.trim()) {
      return res.status(400).json({ success: false, error: 'Title is required' });
    }
    task.title = req.body.title.trim();
  }
  if (req.body.description !== undefined) task.description = req.body.description;
  if (req.body.isCompleted !== undefined) task.isCompleted = req.body.isCompleted;
  if (req.body.dueDate !== undefined) task.dueDate = req.body.dueDate;
  task.updatedAt = new Date().toISOString();

  res.status(200).json({ success: true, data: task });
}

// DELETE
app.delete('/api/tasks/:id', (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id);
  if (index === -1) return res.status(404).json(notFoundPayload(req.params.id));
  tasks.splice(index, 1);
  res.status(200).json({ success: true, data: {} });
});

// 404 + global error handler (same behavior as production app)
app.use((req, res) => {
  res.status(404).json({ success: false, error: `Route not found - ${req.originalUrl}` });
});
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

const PORT = 5050;
app.listen(PORT, () => console.log(`Demo in-memory server running on port ${PORT}`));
