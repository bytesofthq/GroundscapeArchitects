import { Router } from 'express';
import { getAllHomeSections, getHomeSection, updateHomeSection, getVisibleHomeSections, initializeHomeSections } from '../controllers/homeSectionController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllHomeSections);
router.get('/visible', getVisibleHomeSections);
router.post('/initialize', protect, authorize('superadmin', 'admin'), initializeHomeSections);
router.get('/:id', getHomeSection);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateHomeSection);

export default router;
