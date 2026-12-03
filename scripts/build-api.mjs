import { mkdir } from 'node:fs/promises';
import { build } from 'esbuild';

await mkdir('build', { recursive: true });

await build({
  entryPoints: ['src/server/vercelApi.ts'],
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',
  packages: 'external',
  outfile: 'build/api-handler.mjs',
});

console.log('Bundled Vercel API -> build/api-handler.mjs');
