import Team from '../models/Team.js';
import { getAll, getOne, getBySlug, createOne, updateOne, deleteOne } from './crudController.js';

export const getAllTeam = getAll(Team, ['name', 'designation']);
export const getTeamMember = getOne(Team);
export const getTeamBySlug = getBySlug(Team);
export const createTeamMember = createOne(Team, 'name');
export const updateTeamMember = updateOne(Team, 'name');
export const deleteTeamMember = deleteOne(Team);
