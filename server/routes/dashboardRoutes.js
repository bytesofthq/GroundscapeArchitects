import { Router } from 'express';
import { getDashboardStats, getActivityLogs } from '../controllers/dashboardController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/stats', protect, authorize('superadmin', 'admin'), getDashboardStats);
router.get('/activity', protect, authorize('superadmin', 'admin'), getActivityLogs);

export default router;
