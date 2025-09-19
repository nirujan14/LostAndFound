import express from 'express';
import multer from 'multer';
import { protect, isOwnerOrAdmin } from '../middleware/auth.js';
import LostItem from '../models/LostItem.js';
import { createLost, getLost, updateLost, deleteLost } from '../controllers/lostController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getLost);
router.post('/', protect, upload.single('image'), createLost);
router.put('/:id', protect, isOwnerOrAdmin(LostItem), upload.single('image'), updateLost);
router.delete('/:id', protect, isOwnerOrAdmin(LostItem), deleteLost);

export default router;
