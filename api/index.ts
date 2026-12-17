import type { Request, Response } from 'express';
import { createApiApp } from '../src/serverApp.js';

let cachedApp: ReturnType<typeof createApiApp> | null = null;

function getApp() {
  if (!cachedApp) {
    cachedApp = createApiApp();
  }
  return cachedApp;
}

export default function handler(req: Request, res: Response) {
  try {
    const rawUrl = typeof req.url === 'string' ? req.url : '/';
    const parsed = new URL(rawUrl, 'http://localhost');
    const rewrittenSubpath = parsed.searchParams.get('__path');

    if (rewrittenSubpath) {
      parsed.searchParams.delete('__path');
      const cleanSubpath = rewrittenSubpath
        .replace(/^\/+/, '')
        .replace(/^api\/+/, '');
      const qs = parsed.searchParams.toString();
      req.url = `/api/${cleanSubpath}${qs ? `?${qs}` : ''}`;
    } else if (!parsed.pathname.startsWith('/api/')) {
      const cleanPath = parsed.pathname.replace(/^\/+/, '');
      req.url = `/api/${cleanPath}${parsed.search}`;
    }

    const app = getApp();
    return app(req, res);
  } catch (err) {
    if (!res.headersSent) {
      res.status(500).json({
        error:
          err instanceof Error
            ? `Vercel API initialization failed: ${err.message}`
            : 'Unexpected Vercel API initialization error.',
      });
    }
    return undefined;
  }
}
