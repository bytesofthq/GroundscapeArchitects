/**
 * Async Error Catcher
 * 
 * Wraps async route handlers to catch errors and pass them
 * to the global error handler, eliminating try-catch boilerplate.
 * 
 * @param {Function} fn - Async function to wrap
 * @returns {Function} Express middleware function
 */

export const catchAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default catchAsync;
