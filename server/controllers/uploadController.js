/**
 * Upload Controller — Cloudinary file uploads
 */

import { v2 as cloudinary } from 'cloudinary';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

// Upload single file
export const uploadFile = catchAsync(async (req, res) => {
  if (!req.file) {
    throw ApiError.badRequest('No file provided');
  }

  const folder = req.body.folder || 'general';

  // Convert buffer to base64 data URI for Cloudinary
  const b64 = Buffer.from(req.file.buffer).toString('base64');
  const dataURI = `data:${req.file.mimetype};base64,${b64}`;

  const result = await cloudinary.uploader.upload(dataURI, {
    folder: `groundscape/${folder}`,
    resource_type: 'auto',
    quality: 'auto',
    fetch_format: 'auto',
  });

  ApiResponse.success(res, 200, 'File uploaded successfully', {
    url: result.secure_url,
    public_id: result.public_id,
    width: result.width,
    height: result.height,
    format: result.format,
    bytes: result.bytes,
  });
});

// Upload multiple files
export const uploadFiles = catchAsync(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    throw ApiError.badRequest('No files provided');
  }

  const folder = req.body.folder || 'general';
  const uploadResults = [];

  for (const file of req.files) {
    const b64 = Buffer.from(file.buffer).toString('base64');
    const dataURI = `data:${file.mimetype};base64,${b64}`;

    const result = await cloudinary.uploader.upload(dataURI, {
      folder: `groundscape/${folder}`,
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto',
    });

    uploadResults.push({
      url: result.secure_url,
      public_id: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
      originalName: file.originalname,
    });
  }

  ApiResponse.success(res, 200, 'Files uploaded successfully', uploadResults);
});

// Delete file from Cloudinary
export const deleteFile = catchAsync(async (req, res) => {
  const { public_id } = req.body;
  if (!public_id) throw ApiError.badRequest('public_id is required');

  await cloudinary.uploader.destroy(public_id);
  ApiResponse.success(res, 200, 'File deleted successfully');
});
