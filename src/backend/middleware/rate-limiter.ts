import rateLimit from 'express-rate-limit';

// Simulates Redis-backed Rate Limiter at the API Gateway level
export const globalRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  validate: { xForwardedForHeader: false },
  message: {
    error: 'Too Many Requests',
    message: 'Rate limit exceeded. Please try again later.'
  }
});

// A stricter limit for auth routes to prevent brute-force
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  validate: { xForwardedForHeader: false },
  message: {
    error: 'Strict Rate Limit',
    message: 'Too many authentication attempts. IP locked for 15 minutes.'
  }
});
