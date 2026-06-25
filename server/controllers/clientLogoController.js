import ClientLogo from '../models/ClientLogo.js';
import { getAll, getOne, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllClientLogos = getAll(ClientLogo, ['name']);
export const getClientLogo = getOne(ClientLogo);
export const createClientLogo = createOne(ClientLogo, 'name');
export const updateClientLogo = updateOne(ClientLogo, 'name');
export const deleteClientLogo = deleteOne(ClientLogo);
