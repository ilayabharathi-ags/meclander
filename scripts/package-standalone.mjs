import { access, cp, mkdir, rename, rm, writeFile } from 'node:fs/promises';

// Preserve the existing Linode release and systemd directory layout.
await rm('dist/standalone', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('.next/standalone', 'dist/standalone', { recursive: true });
await cp('.next/static', 'dist/standalone/.next/static', { recursive: true });
await cp('public', 'dist/standalone/public', { recursive: true });

// Existing deployments set HOST. Next.js standalone reads HOSTNAME.
await rename('dist/standalone/server.js', 'dist/standalone/next-server.js');
await writeFile('dist/standalone/server.js', `if (process.env.HOST) process.env.HOSTNAME = process.env.HOST;
import('./next-server.js');
`);

// The existing Linode CI still checks the former static-client revision path.
// Keep its revision marker available while Next.js serves it from public/.
try {
  await access('public/deploy-revision.txt');
  await mkdir('dist/standalone/dist/client', { recursive: true });
  await cp('public/deploy-revision.txt', 'dist/standalone/dist/client/deploy-revision.txt');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
