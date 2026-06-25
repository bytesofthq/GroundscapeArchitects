import { Router } from 'express';
import { getAllStatistics, getStatistic, createStatistic, updateStatistic, deleteStatistic } from '../controllers/statisticController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllStatistics);
router.get('/:id', getStatistic);
router.post('/', protect, authorize('superadmin', 'admin'), createStatistic);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateStatistic);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteStatistic);

export default router;
