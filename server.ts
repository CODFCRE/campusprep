import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { createApiApp, ensureApiInitialized } from './src/server/createApiApp';
import { getStorageMode } from './src/db/studentRepository';

const PORT = Number(process.env.PORT) || 3000;
const CURRENT_DIR =
  typeof import.meta !== 'undefined' && typeof import.meta.dirname === 'string'
    ? import.meta.dirname
    : typeof import.meta !== 'undefined' && typeof import.meta.url === 'string'
    ? path.dirname(fileURLToPath(import.meta.url))
    : process.cwd();
const BASE_DIR = path.resolve(CURRENT_DIR);

async function startServer() {
  await ensureApiInitialized();

  const app = createApiApp();

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(BASE_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled server error:', err);
    res.status(500).json({ success: false, error: 'Internal server error.' });
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Campus Prep server listening on http://0.0.0.0:${PORT} (storage: ${getStorageMode()})`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start Campus Prep server:', err);
  process.exit(1);
});
