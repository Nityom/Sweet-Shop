import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Public routes
router.post('/register', AuthController.register);

// Protected routes
router.get('/profile', authenticateToken, AuthController.getProfile);

export { router as authRoutes };