import FAQ from '../models/FAQ.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllFAQs = getAll(FAQ, ['question', 'answer', 'category']);
export const getFAQ = getOne(FAQ);
export const createFAQ = createOne(FAQ, 'question');
export const updateFAQ = updateOne(FAQ, 'question');
export const deleteFAQ = deleteOne(FAQ);
