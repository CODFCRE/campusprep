import type { IncomingMessage, ServerResponse } from 'node:http';
import type { createApiApp } from '../src/server/createApiApp';

type ApiApp = ReturnType<typeof createApiApp>;

class ApiInitializationError extends Error {
  constructor(
    readonly stage: 'server-module-load' | 'app-construction',
    readonly originalError: unknown
  ) {
    super(`Campus Prep API initialization failed during ${stage}.`);
    this.name = 'ApiInitializationError';
  }
}

let apiAppPromise: Promise<ApiApp> | null = null;

async function loadApiApp(): Promise<ApiApp> {
  let createApp: typeof createApiApp;
  try {
    ({ createApiApp: createApp } = await import('../src/server/createApiApp'));
  } catch (error) {
    throw new ApiInitializationError('server-module-load', error);
  }

  try {
    return createApp();
  } catch (error) {
    throw new ApiInitializationError('app-construction', error);
  }
}

function getApiApp(): Promise<ApiApp> {
  if (!apiAppPromise) {
    apiAppPromise = loadApiApp().catch((error: unknown) => {
      apiAppPromise = null;
      throw error;
    });
  }
  return apiAppPromise;
}

function getErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = error.code;
    if (typeof code === 'string') return code;
  }
  return error instanceof Error ? error.name : 'UnknownError';
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    const app = await getApiApp();
    return app(req as Parameters<ApiApp>[0], res as Parameters<ApiApp>[1]);
  } catch (error) {
    console.error('Failed to initialize Campus Prep API:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const stage = error instanceof ApiInitializationError ? error.stage : 'unknown';
    const cause = error instanceof ApiInitializationError ? error.originalError : error;
    res.end(
      JSON.stringify({
        success: false,
        error: 'API initialization failed.',
        diagnostic: { stage, code: getErrorCode(cause) },
      })
    );
  }
}
