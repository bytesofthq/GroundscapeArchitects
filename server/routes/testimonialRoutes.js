import { Router } from 'express';
import { getAllTestimonials, getTestimonial, createTestimonial, updateTestimonial, deleteTestimonial } from '../controllers/testimonialController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllTestimonials);
router.get('/:id', getTestimonial);
router.post('/', protect, authorize('superadmin', 'admin'), createTestimonial);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateTestimonial);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteTestimonial);

export default router;
