/**
 * Cloudinary Configuration
 * 
 * Configures Cloudinary SDK for image uploads and management.
 */

import { v2 as cloudinary } from 'cloudinary';

export const configureCloudinary = () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  console.log('☁️  Cloudinary configured');
};

/**
 * Upload image to Cloudinary
 * @param {string} filePath - Path to the file or base64 data URI
 * @param {string} folder - Cloudinary folder name
 * @returns {Object} - Upload result with public_id, secure_url, etc.
 */
export const uploadToCloudinary = async (filePath, folder = 'groundscape') => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: `groundscape/${folder}`,
      resource_type: 'auto',
      quality: 'auto',
      fetch_format: 'auto',
    });
    return {
      public_id: result.public_id,
      url: result.secure_url,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    };
  } catch (error) {
    throw new Error(`Cloudinary upload failed: ${error.message}`);
  }
};

/**
 * Delete image from Cloudinary
 * @param {string} publicId - Cloudinary public ID
 */
export const deleteFromCloudinary = async (publicId) => {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error(`Cloudinary delete failed: ${error.message}`);
  }
};

/**
 * Upload multiple images to Cloudinary
 * @param {Array} files - Array of file paths
 * @param {string} folder - Cloudinary folder name
 * @returns {Array} - Array of upload results
 */
export const uploadMultipleToCloudinary = async (files, folder = 'groundscape') => {
  const uploadPromises = files.map((file) => uploadToCloudinary(file, folder));
  return Promise.all(uploadPromises);
};

export default cloudinary;
