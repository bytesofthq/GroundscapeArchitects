import { Router } from 'express';
import { getAllFAQs, getFAQ, createFAQ, updateFAQ, deleteFAQ } from '../controllers/faqController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { faqValidator } from '../validators/commonValidators.js';

const router = Router();

router.get('/', getAllFAQs);
router.get('/:id', getFAQ);
router.post('/', protect, authorize('superadmin', 'admin'), faqValidator, validate, createFAQ);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateFAQ);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteFAQ);

export default router;
