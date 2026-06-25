/**
 * File Upload Middleware (Multer)
 * 
 * Configures Multer for handling file uploads with size and type restrictions.
 * Files are stored in memory (buffer) for direct Cloudinary upload.
 */

import multer from 'multer';
import { ApiError } from '../utils/ApiError.js';

// Store files in memory for direct Cloudinary upload
const storage = multer.memoryStorage();

// File filter — allow only images and videos
const fileFilter = (req, file, cb) => {
  const allowedImageTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
  const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
  const allowedDocTypes = ['application/pdf'];

  const allAllowed = [...allowedImageTypes, ...allowedVideoTypes, ...allowedDocTypes];

  if (allAllowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ApiError(`File type ${file.mimetype} is not supported`, 400), false);
  }
};

// Single file upload
export const uploadSingle = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).single('file');

// Multiple files upload (max 10)
export const uploadMultiple = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
}).array('files', 10);

// Upload with specific field name
export const uploadField = (fieldName, maxCount = 1) => {
  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 },
  }).single(fieldName);
};

// Resume upload (PDF only)
export const uploadResume = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new ApiError('Only PDF files are allowed for resumes', 400), false);
    }
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).single('resume');

export default { uploadSingle, uploadMultiple, uploadField, uploadResume };
