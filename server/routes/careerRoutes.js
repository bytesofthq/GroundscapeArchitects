import { Router } from 'express';
import { getAllCareers, getCareer, getCareerBySlug, createCareer, updateCareer, deleteCareer, applyForJob, getApplications } from '../controllers/careerController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { careerValidator, applicationValidator } from '../validators/commonValidators.js';

const router = Router();

router.get('/', getAllCareers);
router.get('/slug/:slug', getCareerBySlug);
router.get('/:id', getCareer);
router.post('/', protect, authorize('superadmin', 'admin'), careerValidator, validate, createCareer);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateCareer);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteCareer);
router.post('/:id/apply', applicationValidator, validate, applyForJob);
router.get('/:id/applications', protect, authorize('superadmin', 'admin'), getApplications);

export default router;
