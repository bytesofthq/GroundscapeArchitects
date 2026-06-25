import { Router } from 'express';
import { getAllHeroes, getHero, createHero, updateHero, deleteHero, getActiveHero } from '../controllers/heroController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllHeroes);
router.get('/active/:page', getActiveHero);
router.get('/:id', getHero);
router.post('/', protect, authorize('superadmin', 'admin'), createHero);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateHero);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteHero);

export default router;
