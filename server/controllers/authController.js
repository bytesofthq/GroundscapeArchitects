/**
 * Auth Controller
 * 
 * Handles user registration, login, token refresh,
 * password reset, and profile management.
 */

import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { catchAsync } from '../utils/catchAsync.js';
import { sendPasswordResetEmail } from '../config/email.js';

/**
 * Register a new admin user
 * POST /api/auth/register
 * Access: SuperAdmin only
 */
export const register = catchAsync(async (req, res) => {
  const { name, email, password, role } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw ApiError.conflict('User with this email already exists');
  }

  const user = await User.create({ name, email, password, role: role || 'editor' });

  const userData = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  ApiResponse.created(res, 'User registered successfully', userData);
});

/**
 * Login user
 * POST /api/auth/login
 */
export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  // Find user with password field
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.isActive) {
    throw ApiError.unauthorized('Account is deactivated. Contact admin.');
  }

  // Compare password
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  // Generate tokens
  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  // Save refresh token to database
  user.refreshToken = refreshToken;
  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });

  // Set refresh token as httpOnly cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  // Log activity
  await ActivityLog.create({
    user: user._id,
    action: 'login',
    resource: 'auth',
    description: `${user.name} logged in`,
    ipAddress: req.ip,
    userAgent: req.get('User-Agent'),
  });

  ApiResponse.success(res, 200, 'Login successful', {
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
    accessToken,
  });
});

/**
 * Refresh access token
 * POST /api/auth/refresh
 */
export const refreshToken = catchAsync(async (req, res) => {
  const token = req.cookies.refreshToken || req.body.refreshToken;

  if (!token) {
    throw ApiError.unauthorized('Refresh token is required');
  }

  // Verify refresh token
  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

  // Find user with refresh token
  const user = await User.findById(decoded.id).select('+refreshToken');
  if (!user || user.refreshToken !== token) {
    throw ApiError.unauthorized('Invalid refresh token');
  }

  // Generate new access token
  const accessToken = user.generateAccessToken();

  ApiResponse.success(res, 200, 'Token refreshed', { accessToken });
});

/**
 * Logout
 * POST /api/auth/logout
 */
export const logout = catchAsync(async (req, res) => {
  // Clear refresh token from DB
  if (req.user) {
    await User.findByIdAndUpdate(req.user._id, { refreshToken: '' });

    await ActivityLog.create({
      user: req.user._id,
      action: 'logout',
      resource: 'auth',
      description: `${req.user.name} logged out`,
    });
  }

  // Clear cookie
  res.cookie('refreshToken', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  ApiResponse.success(res, 200, 'Logged out successfully');
});

/**
 * Forgot Password
 * POST /api/auth/forgot-password
 */
export const forgotPassword = catchAsync(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    // Don't reveal if user exists
    return ApiResponse.success(res, 200, 'If the email exists, a reset link has been sent.');
  }

  const resetToken = user.generateResetToken();
  await user.save({ validateBeforeSave: false });

  const resetUrl = `${process.env.FRONTEND_URL}/admin/reset-password/${resetToken}`;

  try {
    await sendPasswordResetEmail(user.email, resetUrl);
    ApiResponse.success(res, 200, 'Password reset email sent');
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    throw ApiError.internal('Error sending email. Please try again.');
  }
});

/**
 * Reset Password
 * PUT /api/auth/reset-password/:token
 */
export const resetPassword = catchAsync(async (req, res) => {
  const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    throw ApiError.badRequest('Invalid or expired reset token');
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  ApiResponse.success(res, 200, 'Password reset successful');
});

/**
 * Get current user profile
 * GET /api/auth/me
 */
export const getMe = catchAsync(async (req, res) => {
  const user = await User.findById(req.user._id);
  ApiResponse.success(res, 200, 'Profile fetched', user);
});

/**
 * Update profile
 * PUT /api/auth/profile
 */
export const updateProfile = catchAsync(async (req, res) => {
  const { name, email, avatar } = req.body;
  const updates = {};
  if (name) updates.name = name;
  if (email) updates.email = email;
  if (avatar) updates.avatar = avatar;

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  ApiResponse.success(res, 200, 'Profile updated', user);
});

/**
 * Change password
 * PUT /api/auth/change-password
 */
export const changePassword = catchAsync(async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');

  const isMatch = await user.comparePassword(req.body.currentPassword);
  if (!isMatch) {
    throw ApiError.badRequest('Current password is incorrect');
  }

  user.password = req.body.newPassword;
  await user.save();

  ApiResponse.success(res, 200, 'Password changed successfully');
});

/**
 * Get all users (admin)
 * GET /api/auth/users
 */
export const getUsers = catchAsync(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  ApiResponse.success(res, 200, 'Users fetched', users);
});

/**
 * Delete user
 * DELETE /api/auth/users/:id
 */
export const deleteUser = catchAsync(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw ApiError.notFound('User not found');

  if (user.role === 'superadmin') {
    throw ApiError.forbidden('Cannot delete super admin');
  }

  await User.findByIdAndDelete(req.params.id);
  ApiResponse.success(res, 200, 'User deleted successfully');
});
