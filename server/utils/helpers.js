/**
 * Utility Helpers
 * 
 * Common utility functions used across the application.
 */

import slugify from 'slugify';

/**
 * Generate URL-friendly slug from text
 * @param {string} text - Input text
 * @returns {string} Slugified text
 */
export const generateSlug = (text) => {
  return slugify(text, {
    lower: true,
    strict: true,
    trim: true,
  });
};

/**
 * Calculate reading time for content
 * @param {string} content - Article content
 * @returns {number} Estimated reading time in minutes
 */
export const calculateReadingTime = (content) => {
  if (!content) return 1;
  const wordsPerMinute = 200;
  const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
};

/**
 * Build pagination query parameters
 * @param {Object} query - Express query object
 * @returns {Object} { page, limit, skip }
 */
export const getPagination = (query) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

/**
 * Build sort object from query string
 * @param {string} sortStr - Sort string (e.g., '-createdAt,title')
 * @returns {Object} Mongoose sort object
 */
export const buildSort = (sortStr) => {
  if (!sortStr) return { createdAt: -1 };

  const sortObj = {};
  sortStr.split(',').forEach((field) => {
    if (field.startsWith('-')) {
      sortObj[field.substring(1)] = -1;
    } else {
      sortObj[field] = 1;
    }
  });
  return sortObj;
};

/**
 * Build search filter for MongoDB
 * @param {string} searchStr - Search query
 * @param {Array} fields - Fields to search in
 * @returns {Object} MongoDB $or query
 */
export const buildSearchFilter = (searchStr, fields) => {
  if (!searchStr) return {};
  
  const regex = new RegExp(searchStr.trim(), 'i');
  return {
    $or: fields.map((field) => ({ [field]: regex })),
  };
};

/**
 * Remove undefined/null values from an object
 * @param {Object} obj - Input object
 * @returns {Object} Cleaned object
 */
export const cleanObject = (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== undefined && value !== null && value !== '')
  );
};

export default {
  generateSlug,
  calculateReadingTime,
  getPagination,
  buildSort,
  buildSearchFilter,
  cleanObject,
};
