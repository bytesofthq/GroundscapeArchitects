import BlogCategory from '../models/BlogCategory.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllBlogCategories = getAll(BlogCategory, ['name']);
export const getBlogCategory = getOne(BlogCategory);
export const createBlogCategory = createOne(BlogCategory, 'name');
export const updateBlogCategory = updateOne(BlogCategory, 'name');
export const deleteBlogCategory = deleteOne(BlogCategory);
