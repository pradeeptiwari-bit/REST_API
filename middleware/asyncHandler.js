/**
 * Wraps an async route handler and forwards any rejected promise
 * to Express's error-handling middleware instead of requiring a
 * try/catch block in every controller function.
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

module.exports = asyncHandler;
