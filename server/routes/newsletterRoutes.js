import { Router } from 'express';
import { getAllSubscribers, subscribe, unsubscribe, deleteSubscriber } from '../controllers/newsletterController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { newsletterValidator } from '../validators/commonValidators.js';

const router = Router();

router.post('/subscribe', newsletterValidator, validate, subscribe);
router.post('/unsubscribe', unsubscribe);
router.get('/', protect, authorize('superadmin', 'admin'), getAllSubscribers);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteSubscriber);

export default router;
