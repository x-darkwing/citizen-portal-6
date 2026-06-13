import { Router, Request, Response } from 'express';
import { mockDb, simulateDbDelay } from '../services/db-mock';
import { redis } from '../services/redis-mock';
import { requireAuth } from '../middleware/auth';
import { globalRateLimiter } from '../middleware/rate-limiter';

const router = Router();

// Apply global rate limiting to all civic routes
router.use(globalRateLimiter);

router.get('/services', async (req: Request, res: Response) => {
  const cacheKey = 'api:civic:services';
  
  // Security Scenario C - Caching Strategy
  const cachedData = await redis.get(cacheKey);
  if (cachedData) {
    res.json({ source: 'redis-cache', data: cachedData, latency: '< 5ms' });
    return;
  }
  
  // Cache MISS - hit DB
  await simulateDbDelay();
  const data = mockDb.services;
  
  await redis.set(cacheKey, data, 60); // Cache for 60s
  
  res.json({ source: 'database', data, latency: '~600ms' });
});

router.get('/tickets', requireAuth, async (req: Request, res: Response) => {
  await simulateDbDelay();
  res.json({ source: 'database', data: mockDb.tickets, latency: '~600ms' });
});

router.get('/user-data', requireAuth, async (req: Request, res: Response) => {
  await simulateDbDelay();
  res.json({ 
    source: 'database', 
    data: {
      tickets: mockDb.tickets,
      documents: mockDb.documents,
      bills: mockDb.bills
    }, 
    latency: '~600ms' 
  });
});

// Protected route example
router.post('/complaint', requireAuth, async (req: Request, res: Response) => {
  await simulateDbDelay();
  const newTicket = {
    id: `TKT-${Math.floor(Math.random() * 10000)}`,
    title: req.body.subject || 'General Grievance',
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
    type: req.body.category || 'Other'
  };
  mockDb.tickets.unshift(newTicket); // In-memory update for session
  res.json({ message: 'Complaint registered successfully', ticketId: newTicket.id, userContext: (req as any).user });
});

export default router;
