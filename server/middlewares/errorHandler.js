/**
 * Global Error Handler Middleware
 * 
 * Catches all errors and returns a standardized error response.
 * Handles Mongoose errors, JWT errors, and custom ApiErrors.
 */

import { ApiError } from '../utils/ApiError.js';

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.stack = err.stack;

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    console.error('❌ Error:', err);
  }

  // Mongoose Bad ObjectId
  if (err.name === 'CastError') {
    error = new ApiError(`Invalid ${err.path}: ${err.value}`, 400);
  }

  // Mongoose Duplicate Key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    error = new ApiError(`Duplicate value for field: ${field}. Please use a different value.`, 409);
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    error = new ApiError('Validation failed', 400, messages);
  }

  // JWT Error
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError('Invalid token. Please log in again.', 401);
  }

  // JWT Expired
  if (err.name === 'TokenExpiredError') {
    error = new ApiError('Token expired. Please log in again.', 401);
  }

  // Multer file size error
  if (err.code === 'LIMIT_FILE_SIZE') {
    error = new ApiError('File too large. Maximum size is 10MB.', 400);
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    errors: error.errors || [],
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};

export default errorHandler;
