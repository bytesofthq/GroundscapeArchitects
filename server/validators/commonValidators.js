/**
 * Common Validators
 */

import { body, param, query } from 'express-validator';

export const objectIdValidator = [
  param('id').isMongoId().withMessage('Invalid ID format'),
];

export const contactValidator = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 2000 }).withMessage('Message too long'),
  body('phone').optional().trim(),
  body('subject').optional().trim(),
];

export const newsletterValidator = [
  body('email').trim().isEmail().withMessage('Valid email is required'),
];

export const projectValidator = [
  body('title').trim().notEmpty().withMessage('Project title is required'),
  body('category').isMongoId().withMessage('Valid category is required'),
];

export const serviceValidator = [
  body('title').trim().notEmpty().withMessage('Service title is required'),
];

export const blogValidator = [
  body('title').trim().notEmpty().withMessage('Blog title is required'),
  body('content').trim().notEmpty().withMessage('Blog content is required'),
];

export const teamValidator = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('designation').trim().notEmpty().withMessage('Designation is required'),
];

export const faqValidator = [
  body('question').trim().notEmpty().withMessage('Question is required'),
  body('answer').trim().notEmpty().withMessage('Answer is required'),
];

export const careerValidator = [
  body('title').trim().notEmpty().withMessage('Job title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
];

export const applicationValidator = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
];
