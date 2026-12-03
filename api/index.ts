import type { IncomingMessage, ServerResponse } from 'node:http';
import type { createApiApp } from '../src/server/createApiApp';

type ApiApp = ReturnType<typeof createApiApp>;

let apiAppPromise: Promise<ApiApp> | null = null;

function getApiApp(): Promise<ApiApp> {
  if (!apiAppPromise) {
    apiAppPromise = (async () => {
      await import('dotenv/config');
      const { createApiApp: createApp } = await import('../src/server/createApiApp');
      return createApp();
    })().catch((error: unknown) => {
      apiAppPromise = null;
      throw error;
    });
  }
  return apiAppPromise;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    const app = await getApiApp();
    return app(req as Parameters<ApiApp>[0], res as Parameters<ApiApp>[1]);
  } catch (error) {
    console.error('Failed to initialize Campus Prep API:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ success: false, error: 'API initialization failed.' }));
  }
}
