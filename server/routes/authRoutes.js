import { Router } from 'express';
import { register, login, refreshToken, logout, forgotPassword, resetPassword, getMe, updateProfile, changePassword, getUsers, deleteUser } from '../controllers/authController.js';
import { protect, authorize } from '../middlewares/auth.js';
import { validate } from '../middlewares/validate.js';
import { registerValidator, loginValidator, forgotPasswordValidator, resetPasswordValidator, changePasswordValidator } from '../validators/authValidators.js';

const router = Router();

router.post('/register', protect, authorize('superadmin'), registerValidator, validate, register);
router.post('/login', loginValidator, validate, login);
router.post('/refresh', refreshToken);
router.post('/logout', protect, logout);
router.post('/forgot-password', forgotPasswordValidator, validate, forgotPassword);
router.put('/reset-password/:token', resetPasswordValidator, validate, resetPassword);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePasswordValidator, validate, changePassword);
router.get('/users', protect, authorize('superadmin', 'admin'), getUsers);
router.delete('/users/:id', protect, authorize('superadmin'), deleteUser);

export default router;
