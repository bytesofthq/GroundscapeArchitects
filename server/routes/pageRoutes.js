import { Router } from 'express';
import { getAllPages, getPage, getPageBySlug, createPage, updatePage, deletePage } from '../controllers/pageController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllPages);
router.get('/slug/:slug', getPageBySlug);
router.get('/:id', getPage);
router.post('/', protect, authorize('superadmin', 'admin'), createPage);
router.put('/:id', protect, authorize('superadmin', 'admin'), updatePage);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deletePage);

export default router;
