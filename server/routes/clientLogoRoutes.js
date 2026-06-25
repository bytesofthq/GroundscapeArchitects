import { Router } from 'express';
import { getAllClientLogos, getClientLogo, createClientLogo, updateClientLogo, deleteClientLogo } from '../controllers/clientLogoController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllClientLogos);
router.get('/:id', getClientLogo);
router.post('/', protect, authorize('superadmin', 'admin'), createClientLogo);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateClientLogo);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteClientLogo);

export default router;
