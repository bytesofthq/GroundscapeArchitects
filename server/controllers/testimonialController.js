import Testimonial from '../models/Testimonial.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllTestimonials = getAll(Testimonial, ['name', 'company']);
export const getTestimonial = getOne(Testimonial);
export const createTestimonial = createOne(Testimonial, 'name');
export const updateTestimonial = updateOne(Testimonial, 'name');
export const deleteTestimonial = deleteOne(Testimonial);
