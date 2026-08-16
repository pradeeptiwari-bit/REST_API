/**
 * Centralized error handler. Every controller and middleware
 * forwards errors here via next(err) so that the client always
 * receives a clean, consistent JSON error response instead of a
 * raw stack trace, and so that a database drop or unexpected
 * runtime crash never takes the whole process down.
 */
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Mongoose bad ObjectId (invalid :id format)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: `Invalid resource id: ${err.value}`,
    });
  }

  // Mongoose validation error (e.g., missing required title)
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      error: messages.join(', '),
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: statusCode === 500 ? 'Internal Server Error' : err.message,
  });
};

module.exports = errorHandler;
