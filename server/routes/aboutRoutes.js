import { Router } from 'express';
import { getAbout, updateAbout } from '../controllers/aboutController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAbout);
router.put('/', protect, authorize('superadmin', 'admin'), updateAbout);

export default router;
