import type { NextFunction, Request, RequestHandler, Response } from 'express';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { createApiApp } from './src/serverApp.js';

const PORT = 3000;
const app = createApiApp();

function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    let viteMiddleware: RequestHandler | null = null;
    let viteInitError: unknown = null;

    const viteReadyPromise = import('vite')
      .then(({ createServer: createViteServer }) =>
        createViteServer({
          server: { middlewareMode: true },
          appType: 'spa',
        })
      )
      .then((vite) => {
        viteMiddleware = vite.middlewares;
      })
      .catch((err) => {
        viteInitError = err;
        console.error('Failed to initialize Vite dev middleware:', err);
      });

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      await viteReadyPromise;
      if (viteInitError) {
        res.status(500).send('Vite dev middleware failed to initialize.');
        return;
      }
      if (viteMiddleware) {
        viteMiddleware(req, res, next);
        return;
      }
      next();
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Intech Digital Academy server running on http://0.0.0.0:${PORT}`);
  });

  httpServer.on('error', (err) => {
    console.error('HTTP server error:', err);
    process.exit(1);
  });
}

startServer();
