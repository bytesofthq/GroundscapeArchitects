import Menu from '../models/Menu.js';
import { getAll, getOne, updateOne } from './crudController.js';
import { catchAsync } from '../utils/catchAsync.js';
import { ApiResponse } from '../utils/ApiResponse.js';

export const getAllMenus = getAll(Menu, ['name']);
export const getMenu = getOne(Menu);
export const updateMenu = updateOne(Menu, 'name');

// Get menu by name (header, footer, sidebar)
export const getMenuByName = catchAsync(async (req, res) => {
  let menu = await Menu.findOne({ name: req.params.name });
  if (!menu) {
    menu = await Menu.create({ name: req.params.name, items: [] });
  }
  ApiResponse.success(res, 200, 'Menu fetched', menu);
});
