import About from '../models/About.js';
import { getSingleton, updateSingleton } from './crudController.js';

export const getAbout = getSingleton(About);
export const updateAbout = updateSingleton(About);
