import { Router } from 'express';
import { getApps, createApp, updateApp, deleteApp } from '../controllers/appController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', getApps);
router.post('/', authenticateToken, createApp);
router.put('/:id', authenticateToken, updateApp);
router.delete('/:id', authenticateToken, deleteApp);

export default router;
