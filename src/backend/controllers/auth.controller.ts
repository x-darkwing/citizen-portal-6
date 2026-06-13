import { Request, Response } from 'express';
import { z } from 'zod';
import { mockDb } from '../services/db-mock';
import { generateTokens } from '../middleware/auth';
import { redis } from '../services/redis-mock';

// Input Validation 
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    
    // Simulate DB query
    const user = mockDb.users.find(u => u.email === email && u.password === password);
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    // Issue Tokens and store refresh token in Redis
    const { accessToken, refreshToken } = generateTokens(user.id);
    await redis.set(`refresh_token:${user.id}`, refreshToken, 7 * 24 * 60 * 60);

    res.json({
      message: 'Login successful',
      accessToken,
      refreshToken,
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name, 
        phone: user.phone,
        cnic: user.cnic,
        dob: user.dob,
        address: user.address
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      res.status(400).json({ error: 'Validation failed', details: error.issues });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  const userId = req.body.userId;
  if (userId) {
    // Delete refresh token from Redis
    await redis.del(`refresh_token:${userId}`);
  }
  res.json({ message: 'Logged out successfully' });
};
