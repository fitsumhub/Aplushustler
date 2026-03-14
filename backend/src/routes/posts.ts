import { Router } from 'express';
import { getPosts, createPost, updatePost, deletePost } from '../controllers/postController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getPosts);
router.post('/', authenticateToken, createPost);
router.put('/:id', authenticateToken, updatePost);
router.delete('/:id', authenticateToken, deletePost);

export default router;
