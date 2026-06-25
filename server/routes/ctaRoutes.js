import { Router } from 'express';
import { getAllCTAs, getCTA, createCTA, updateCTA, deleteCTA, getActiveCTA } from '../controllers/ctaController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllCTAs);
router.get('/active', getActiveCTA);
router.get('/:id', getCTA);
router.post('/', protect, authorize('superadmin', 'admin'), createCTA);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateCTA);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteCTA);

export default router;
