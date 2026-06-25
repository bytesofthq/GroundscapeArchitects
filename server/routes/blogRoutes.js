import { Router } from 'express';
import { getAllBlogs, getBlog, getBlogBySlug, createBlog, updateBlog, deleteBlog, getFeaturedBlogs } from '../controllers/blogController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { blogValidator } from '../validators/commonValidators.js';

const router = Router();

router.get('/', getAllBlogs);
router.get('/featured', getFeaturedBlogs);
router.get('/slug/:slug', getBlogBySlug);
router.get('/:id', getBlog);
router.post('/', protect, authorize('superadmin', 'admin', 'editor'), blogValidator, validate, createBlog);
router.put('/:id', protect, authorize('superadmin', 'admin', 'editor'), updateBlog);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteBlog);

export default router;
