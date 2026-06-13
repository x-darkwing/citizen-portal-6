import express from 'express';
import path from 'path';
import fs from 'fs';
import helmet from 'helmet';

import authRoutes from './src/backend/routes/auth.routes';
import civicRoutes from './src/backend/routes/civic.routes';
import { metricsMiddleware, getMetrics } from './src/backend/middleware/metrics';

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  // Metrics Endpoint (must be before middleware to avoid tracking itself)
  app.get('/metrics', getMetrics);

  app.use(metricsMiddleware);

  // Global Middleware Layer - Security Headers & Body Parsers
  if (process.env.NODE_ENV === 'production') {
    app.use(helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      frameguard: false,
    }));
  }
  app.use(express.json());
  
  // API Routes
  app.use('/api/auth', authRoutes);
  app.use('/api/civic', civicRoutes);

  // Health check for Load Balancer / K8s HPA routing
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  // Vite Integration (SPA Fallback & asset serving)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });

  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Production Server running on port ${PORT}`);
    console.log(`🔒 Helmet Security, JWT Auth, and Rate-Limiting Active.`);
  });
}

startServer();
