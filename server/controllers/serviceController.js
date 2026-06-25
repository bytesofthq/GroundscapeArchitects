import Service from '../models/Service.js';
import { getAll, getOne, getBySlug, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllServices = getAll(Service, ['title', 'description']);
export const getService = getOne(Service);
export const getServiceBySlug = getBySlug(Service);
export const createService = createOne(Service, 'title');
export const updateService = updateOne(Service, 'title');
export const deleteService = deleteOne(Service);
