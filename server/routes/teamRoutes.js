import { Router } from 'express';
import { getAllTeam, getTeamMember, getTeamBySlug, createTeamMember, updateTeamMember, deleteTeamMember } from '../controllers/teamController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { teamValidator } from '../validators/commonValidators.js';

const router = Router();

router.get('/', getAllTeam);
router.get('/slug/:slug', getTeamBySlug);
router.get('/:id', getTeamMember);
router.post('/', protect, authorize('superadmin', 'admin'), teamValidator, validate, createTeamMember);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateTeamMember);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteTeamMember);

export default router;
