import Settings from '../models/Settings.js';
import { getSingleton, updateSingleton } from './crudController.js';

export const getSettings = getSingleton(Settings);
export const updateSettings = updateSingleton(Settings);
