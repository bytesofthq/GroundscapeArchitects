import { Router } from 'express';
import { getAllBlogCategories, getBlogCategory, createBlogCategory, updateBlogCategory, deleteBlogCategory } from '../controllers/blogCategoryController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllBlogCategories);
router.get('/:id', getBlogCategory);
router.post('/', protect, authorize('superadmin', 'admin'), createBlogCategory);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateBlogCategory);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteBlogCategory);

export default router;
