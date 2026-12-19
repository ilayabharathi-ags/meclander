import { createHash } from 'node:crypto';
import { access, cp, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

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

// Merge each prerendered page's CSS chunks into a single style block in <head>
// without duplicating the CSS inside the RSC flight payload, while keeping the
// original CSS chunks on disk for client-side navigation to other routes.
const chunksDir = path.join('dist', 'standalone', '.next', 'static', 'chunks');
const htmlRoots = [
  path.join('dist', 'standalone', '.next', 'server', 'app'),
  path.join('dist', 'standalone', '.next', 'server', 'route-cache'),
];

async function collectHtmlFiles(dir) {
  const out = [];
  let entries = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return out;
    throw error;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await collectHtmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const cssLinkRe = /<link\s+rel="stylesheet"\s+href="([^"]*\/_next\/static\/chunks\/([^"?]+\.css))"[^>]*\/>/g;
const bundleCache = new Map();
let inlinedPages = 0;

for (const root of htmlRoots) {
  for (const htmlFile of await collectHtmlFiles(root)) {
    let html = await readFile(htmlFile, 'utf8');
    const matches = [...html.matchAll(cssLinkRe)];
    if (matches.length === 0) continue;

    const hrefs = [];
    const files = [];
    for (const m of matches) {
      if (!files.includes(m[2])) {
        hrefs.push(m[1]);
        files.push(m[2]);
      }
    }
    if (files.length === 0) continue;

    const prefix = hrefs[0].slice(0, hrefs[0].lastIndexOf('/') + 1);
    const key = files.join('|');
    let bundle = bundleCache.get(key);
    if (!bundle) {
      const parts = [];
      for (const f of files) {
        parts.push(await readFile(path.join(chunksDir, f), 'utf8'));
      }
      const merged = parts.join('\n');
      const hash = createHash('sha256').update(merged).digest('hex').slice(0, 12);
      const name = `mec-css-${hash}.css`;
      bundle = { name, css: merged };
      await writeFile(path.join(chunksDir, name), merged, 'utf8');
      bundleCache.set(key, bundle);
    }
    const bundleHref = `${prefix}${bundle.name}`;

    // 1. Remove render-blocking <link rel="stylesheet"> tags and inline once right before </head>
    //    with React 19 hoistable resource metadata (data-precedence + data-href) so hydration stays clean.
    html = html.replace(cssLinkRe, '');
    html = html.replace(
      '</head>',
      () => `<style data-precedence="next" data-href="${bundleHref}">${bundle.css}</style></head>`,
    );

    // 2. Remove stylesheet :HL preload hints and React flight <link rel="stylesheet"> descriptors
    //    so neither the browser nor React re-fetches or duplicates the inlined CSS.
    for (const href of hrefs) {
      const escapedHref = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const hlToken = `:HL[\\"${href}\\",\\"style\\"]`;
      html = html.replaceAll(`${hlToken}\\n`, '').replaceAll(hlToken, '');
      const nodeRe = new RegExp(
        `\\[\\s*\\\\"\\$\\\\",\\\\"link\\\\",\\\\"[^"]*\\\\",\\{\\\\"rel\\\\":\\\\"stylesheet\\\\",\\\\"href\\\\":\\\\"${escapedHref}\\\\"[^}]*\\}\\]`,
        'g',
      );
      html = html.replace(nodeRe, 'null');
    }

    await writeFile(htmlFile, html, 'utf8');
    inlinedPages++;
  }
}
console.log(`Inlined ${bundleCache.size} merged stylesheet(s) across ${inlinedPages} prerendered HTML file(s).`);

// The existing Linode CI still checks the former static-client revision path.
// Keep its revision marker available while Next.js serves it from public/.
try {
  await access('public/deploy-revision.txt');
  await mkdir('dist/standalone/dist/client', { recursive: true });
  await cp('public/deploy-revision.txt', 'dist/standalone/dist/client/deploy-revision.txt');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
