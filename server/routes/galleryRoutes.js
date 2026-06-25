import { Router } from 'express';
import { getAllGallery, getGalleryItem, createGalleryItem, updateGalleryItem, deleteGalleryItem } from '../controllers/galleryController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = Router();

router.get('/', getAllGallery);
router.get('/:id', getGalleryItem);
router.post('/', protect, authorize('superadmin', 'admin'), createGalleryItem);
router.put('/:id', protect, authorize('superadmin', 'admin'), updateGalleryItem);
router.delete('/:id', protect, authorize('superadmin', 'admin'), deleteGalleryItem);

export default router;
