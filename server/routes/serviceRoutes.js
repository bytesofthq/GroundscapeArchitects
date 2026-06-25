import { Router } from 'express';
import { getAllServices, getService, getServiceBySlug, createService, updateService, deleteService } from '../controllers/serviceController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { serviceValidator } from '../validators/commonValidators.js';

const router = Router();

router.get('/', getAllServices);
router.get('/slug/:slug', getServiceBySlug);
router.get('/:id', getService);
router.post('/', protect, authorize('superadmin', 'admin'), serviceValidator, validate, createService);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateService);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteService);

export default router;
