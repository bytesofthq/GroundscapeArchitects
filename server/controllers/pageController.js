import Page from '../models/Page.js';
import { getAll, getOne, getBySlug, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllPages = getAll(Page, ['title', 'content']);
export const getPage = getOne(Page);
export const getPageBySlug = getBySlug(Page);
export const createPage = createOne(Page, 'title');
export const updatePage = updateOne(Page, 'title');
export const deletePage = deleteOne(Page);
