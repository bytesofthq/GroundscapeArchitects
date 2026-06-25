import CTA from '../models/CTA.js';
import { getAll, getOne, createOne, updateOne, deleteOne, getSingleton, updateSingleton } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getAllCTAs = getAll(CTA, ['title']);
export const getCTA = getOne(CTA);
export const createCTA = createOne(CTA, 'title');
export const updateCTA = updateOne(CTA, 'title');
export const deleteCTA = deleteOne(CTA);

export const getActiveCTA = catchAsync(async (req, res) => {
  const page = req.query.page || 'home';
  let cta = await CTA.findOne({ page, isActive: true });
  if (!cta) cta = await CTA.findOne({ isActive: true });
  ApiResponse.success(res, 200, 'CTA fetched', cta);
});
