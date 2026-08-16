const Task = require('../models/Task');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
exports.createTask = asyncHandler(async (req, res) => {
  const { title, description, dueDate } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Title is required',
    });
  }

  const task = await Task.create({ title, description, dueDate });

  res.status(201).json({
    success: true,
    data: task,
  });
});

// @desc    Get all tasks (optionally filtered by completion status)
// @route   GET /api/tasks
// @route   GET /api/tasks?completed=true
// @access  Public
exports.getTasks = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.completed !== undefined) {
    filter.isCompleted = req.query.completed === 'true';
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// @desc    Get a single task by id
// @route   GET /api/tasks/:id
// @access  Public
exports.getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: `Task not found with id ${req.params.id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

// @desc    Update an existing task
// @route   PUT /api/tasks/:id
// @route   PATCH /api/tasks/:id
// @access  Public
exports.updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true, // return the updated document
    runValidators: true, // re-run schema validation on update
  });

  if (!task) {
    return res.status(404).json({
      success: false,
      error: `Task not found with id ${req.params.id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Public
exports.deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: `Task not found with id ${req.params.id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: {},
  });
});
