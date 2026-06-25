import { Router } from 'express';
import { getAllCategories, getCategory, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllCategories);
router.get('/:id', getCategory);
router.post('/', protect, authorize('superadmin', 'admin'), createCategory);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateCategory);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteCategory);

export default router;
