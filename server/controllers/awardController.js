import Award from '../models/Award.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllAwards = getAll(Award, ['name', 'organization']);
export const getAward = getOne(Award);
export const createAward = createOne(Award, 'name');
export const updateAward = updateOne(Award, 'name');
export const deleteAward = deleteOne(Award);
