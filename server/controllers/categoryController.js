import ProjectCategory from '../models/ProjectCategory.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllCategories = getAll(ProjectCategory, ['name']);
export const getCategory = getOne(ProjectCategory);
export const createCategory = createOne(ProjectCategory, 'name');
export const updateCategory = updateOne(ProjectCategory, 'name');
export const deleteCategory = deleteOne(ProjectCategory);
