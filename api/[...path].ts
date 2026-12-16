import type { Request, Response } from 'express';
import { createApiApp } from '../src/serverApp.ts';

const app = createApiApp();

export default function handler(req: Request, res: Response) {
  try {
    const rawUrl = typeof req.url === 'string' ? req.url : '/';
    if (!rawUrl.startsWith('/api/')) {
      const queryPath = req.query?.path;
      const segments = Array.isArray(queryPath)
        ? queryPath.join('/')
        : typeof queryPath === 'string'
        ? queryPath
        : rawUrl.replace(/^\/+/, '');
      const qsIndex = rawUrl.indexOf('?');
      const qs = qsIndex >= 0 ? rawUrl.slice(qsIndex) : '';
      const cleanSegments = segments.replace(/^api\/+/, '').replace(/^\/+/, '');
      req.url = `/api/${cleanSegments}${qs}`;
    }

    return app(req, res);
  } catch (err) {
    if (!res.headersSent) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Unexpected Paystack API server error.',
      });
    }
    return undefined;
  }
}
