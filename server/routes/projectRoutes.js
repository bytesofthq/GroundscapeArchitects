import { Router } from 'express';
import { getAllProjects, getProject, getProjectBySlug, createProject, updateProject, deleteProject, getFeaturedProjects, getProjectsByCategory } from '../controllers/projectController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { projectValidator, objectIdValidator } from '../validators/commonValidators.js';

const router = Router();

// Public routes
router.get('/', getAllProjects);
router.get('/featured', getFeaturedProjects);
router.get('/slug/:slug', getProjectBySlug);
router.get('/category/:categoryId', getProjectsByCategory);
router.get('/:id', getProject);

// Admin routes
router.post('/', protect, authorize('superadmin', 'admin'), projectValidator, validate, createProject);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateProject);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteProject);

export default router;
