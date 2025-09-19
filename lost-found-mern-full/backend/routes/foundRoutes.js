import express from 'express';
import multer from 'multer';
import { protect, isAdmin } from '../middleware/auth.js';
import { createFound, getFound, updateFound, deleteFound } from '../controllers/foundController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getFound);
router.post('/', protect, isAdmin, upload.single('image'), createFound);
router.put('/:id', protect, isAdmin, upload.single('image'), updateFound);
router.delete('/:id', protect, isAdmin, deleteFound);

export default router;
