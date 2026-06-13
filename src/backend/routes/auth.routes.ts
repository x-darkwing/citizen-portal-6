import { Router } from 'express';
import { login, logout } from '../controllers/auth.controller';
import { authRateLimiter } from '../middleware/rate-limiter';

const router = Router();

// Apply stricter rate limits to auth flow (Security Scenario A & B)
router.post('/login', authRateLimiter, login);
router.post('/logout', logout);

export default router;
