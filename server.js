require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Core middleware
app.use(cors());
app.use(express.json()); // safely parse incoming JSON request bodies

// Health check
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'To-Do List API is running' });
});

// API routes
app.use('/api/tasks', taskRoutes);

// 404 handler for unmatched routes
app.use(notFound);

// Global error handler (must be registered last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

module.exports = app;
