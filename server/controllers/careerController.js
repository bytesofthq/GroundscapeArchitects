import Career from '../models/Career.js';
import { getAll, getOne, getBySlug, createOne, updateOne, deleteOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

export const getAllCareers = getAll(Career, ['title', 'department', 'location']);
export const getCareer = getOne(Career);
export const getCareerBySlug = getBySlug(Career);
export const createCareer = createOne(Career, 'title');
export const updateCareer = updateOne(Career, 'title');
export const deleteCareer = deleteOne(Career);

// Apply for a job
export const applyForJob = catchAsync(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) throw ApiError.notFound('Job position not found');

  const application = {
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone || '',
    coverLetter: req.body.coverLetter || '',
    resume: req.body.resume || {},
  };

  career.applications.push(application);
  await career.save();

  ApiResponse.created(res, 'Application submitted successfully');
});

// Get applications for a job
export const getApplications = catchAsync(async (req, res) => {
  const career = await Career.findById(req.params.id);
  if (!career) throw ApiError.notFound('Job position not found');
  ApiResponse.success(res, 200, 'Applications fetched', career.applications);
});
