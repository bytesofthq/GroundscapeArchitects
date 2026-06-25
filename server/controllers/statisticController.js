import Statistic from '../models/Statistic.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllStatistics = getAll(Statistic, ['label']);
export const getStatistic = getOne(Statistic);
export const createStatistic = createOne(Statistic, 'label');
export const updateStatistic = updateOne(Statistic, 'label');
export const deleteStatistic = deleteOne(Statistic);
