import { Router } from 'express';
import { getAllContacts, getContact, submitContact, deleteContact, markAsRead, replyToContact, exportContacts } from '../controllers/contactController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { contactValidator } from '../validators/commonValidators.js';

const router = Router();

router.post('/', contactValidator, validate, submitContact);
router.get('/', protect, authorize('superadmin', 'admin'), getAllContacts);
router.get('/export', protect, authorize('superadmin', 'admin'), exportContacts);
router.get('/:id', protect, authorize('superadmin', 'admin'), getContact);
router.put('/:id/read', protect, authorize('superadmin', 'admin'), markAsRead);
router.put('/:id/reply', protect, authorize('superadmin', 'admin'), replyToContact);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteContact);

export default router;
