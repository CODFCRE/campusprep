import { build } from 'esbuild';

await build({
  entryPoints: ['src/server/vercelApi.ts'],
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',
  packages: 'external',
  outfile: 'api/index.mjs',
});

console.log('Bundled Vercel serverless API -> api/index.mjs');
