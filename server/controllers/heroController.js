import Hero from '../models/Hero.js';
import { getAll, getOne, createOne, updateOne, deleteOne, getSingleton } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getAllHeroes = getAll(Hero, ['heading', 'subHeading']);
export const getHero = getOne(Hero);
export const createHero = createOne(Hero, 'heading');
export const updateHero = updateOne(Hero, 'heading');
export const deleteHero = deleteOne(Hero);

// Get active hero for a specific page
export const getActiveHero = catchAsync(async (req, res) => {
  const page = req.params.page || 'home';
  let hero = await Hero.findOne({ page, isActive: true });
  if (!hero) {
    hero = await Hero.findOne({ page });
  }
  if (!hero) {
    hero = await Hero.create({ page });
  }
  ApiResponse.success(res, 200, 'Hero fetched', hero);
});
