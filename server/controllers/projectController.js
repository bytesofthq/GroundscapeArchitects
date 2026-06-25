/**
 * Project Controller — extends generic CRUD with project-specific logic
 */

import Project from '../models/Project.js';
import { getAll, getOne, getBySlug, createOne, updateOne, deleteOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getAllProjects = getAll(Project, ['title', 'description', 'location', 'client'], 'category');
export const getProject = getOne(Project, 'category,relatedProjects');
export const getProjectBySlug = getBySlug(Project, 'category,relatedProjects');
export const createProject = createOne(Project, 'title');
export const updateProject = updateOne(Project, 'title');
export const deleteProject = deleteOne(Project);

// Get featured projects
export const getFeaturedProjects = catchAsync(async (req, res) => {
  const projects = await Project.find({ isFeatured: true, publishStatus: 'published' })
    .populate('category').sort({ order: 1 }).limit(parseInt(req.query.limit) || 6);
  ApiResponse.success(res, 200, 'Featured projects fetched', projects);
});

// Get projects by category slug
export const getProjectsByCategory = catchAsync(async (req, res) => {
  const projects = await Project.find({ category: req.params.categoryId, publishStatus: 'published' })
    .populate('category').sort({ createdAt: -1 });
  ApiResponse.success(res, 200, 'Projects fetched', projects);
});
