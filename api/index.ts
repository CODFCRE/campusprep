import type { IncomingMessage, ServerResponse } from 'node:http';
import vercelApiHandler from '../src/server/vercelApi';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  return vercelApiHandler(req, res);
}
