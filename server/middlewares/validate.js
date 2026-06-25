/**
 * Validation Middleware
 * 
 * Runs express-validator checks and returns formatted errors.
 */

import { validationResult } from 'express-validator';
import { ApiError } from '../utils/ApiError.js';

/**
 * Validate request against express-validator rules
 * Use as the last middleware after validation chain:
 *   router.post('/', [...validationRules], validate, controller)
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
      value: err.value,
    }));

    throw ApiError.badRequest('Validation failed', formattedErrors);
  }

  next();
};

export default validate;
