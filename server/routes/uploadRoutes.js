import { Router } from 'express';
import { uploadFile, uploadFiles, deleteFile } from '../controllers/uploadController.js';
import { uploadSingle, uploadMultiple } from '../middlewares/upload.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.post('/single', protect, authorize('superadmin', 'admin', 'editor'), uploadSingle, uploadFile);
router.post('/multiple', protect, authorize('superadmin', 'admin', 'editor'), uploadMultiple, uploadFiles);
router.delete('/', protect, authorize('superadmin', 'admin'), deleteFile);

export default router;
