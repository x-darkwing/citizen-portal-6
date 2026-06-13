import client from 'prom-client';
import { Request, Response, NextFunction } from 'express';

// Create a Registry
const register = new client.Registry();

// Add a default label which is added to all metrics
register.setDefaultLabels({
  app: 'civiclink-backend'
});

// Enable the collection of default metrics
client.collectDefaultMetrics({ register });

// Custom metrics
export const httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in microseconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10]
});

// Active users approximate gauge
export const activeUsersGauge = new client.Gauge({
  name: 'active_users',
  help: 'Number of currently active users',
  labelNames: ['status']
});

register.registerMetric(httpRequestDurationMicroseconds);
register.registerMetric(activeUsersGauge);

// Middleware to record request metrics
export const metricsMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const startEpoch = Date.now();
  
  res.on('finish', () => {
    const responseTimeInMs = Date.now() - startEpoch;
    const responseTimeInSecs = responseTimeInMs / 1000;
    
    // We only want to record metrics for valid paths, optionally strip variables
    const route = req.route ? req.route.path : req.path;
    
    httpRequestDurationMicroseconds
      .labels(req.method, route, res.statusCode.toString())
      .observe(responseTimeInSecs);
  });
  
  next();
};

export const getMetrics = async (req: Request, res: Response) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
};
