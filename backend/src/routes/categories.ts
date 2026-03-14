import { Router } from 'express';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getCategories);
router.post('/', authenticateToken, createCategory);
router.put('/:slug', authenticateToken, updateCategory);
router.delete('/:slug', authenticateToken, deleteCategory);

export default router;
