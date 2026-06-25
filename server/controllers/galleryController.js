import Gallery from '../models/Gallery.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllGallery = getAll(Gallery, ['title', 'caption', 'category'], 'project');
export const getGalleryItem = getOne(Gallery, 'project');
export const createGalleryItem = createOne(Gallery, 'title');
export const updateGalleryItem = updateOne(Gallery, 'title');
export const deleteGalleryItem = deleteOne(Gallery);
