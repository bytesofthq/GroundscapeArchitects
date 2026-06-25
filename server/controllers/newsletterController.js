import Newsletter from '../models/Newsletter.js';
import { getAll, deleteOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

export const getAllSubscribers = getAll(Newsletter, ['email']);
export const deleteSubscriber = deleteOne(Newsletter);

// Subscribe
export const subscribe = catchAsync(async (req, res) => {
  const { email } = req.body;
  const existing = await Newsletter.findOne({ email });
  if (existing) {
    if (existing.isActive) {
      throw ApiError.conflict('Already subscribed');
    }
    existing.isActive = true;
    existing.unsubscribedAt = undefined;
    await existing.save();
    return ApiResponse.success(res, 200, 'Re-subscribed successfully');
  }
  await Newsletter.create({ email });
  ApiResponse.created(res, 'Subscribed successfully');
});

// Unsubscribe
export const unsubscribe = catchAsync(async (req, res) => {
  const subscriber = await Newsletter.findOne({ email: req.body.email });
  if (!subscriber) throw ApiError.notFound('Email not found');
  subscriber.isActive = false;
  subscriber.unsubscribedAt = new Date();
  await subscriber.save();
  ApiResponse.success(res, 200, 'Unsubscribed successfully');
});
