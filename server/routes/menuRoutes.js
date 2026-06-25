import { Router } from 'express';
import { getAllMenus, getMenu, updateMenu, getMenuByName } from '../controllers/menuController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllMenus);
router.get('/name/:name', getMenuByName);
router.get('/:id', getMenu);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateMenu);

export default router;
