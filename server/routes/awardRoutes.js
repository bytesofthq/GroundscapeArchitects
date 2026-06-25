import { Router } from 'express';
import { getAllAwards, getAward, createAward, updateAward, deleteAward } from '../controllers/awardController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllAwards);
router.get('/:id', getAward);
router.post('/', protect, authorize('superadmin', 'admin'), createAward);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateAward);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteAward);

export default router;
