import { Router } from 'express';
import { login, changeCredentials } from '../controllers/authController';
import { authenticateToken } from '../middleware/authMiddleware';
import { loginLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/login', loginLimiter, login);
router.post('/change-credentials', authenticateToken, changeCredentials);

export default router;
