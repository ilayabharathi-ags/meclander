import { sites } from '@openai/sites-vite-plugin';
import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { defineConfig, type Plugin } from 'vite';
import hostingConfig from './.openai/hosting.json';

// Keep non-route-owned vinext shims (such as navigation.js) out of the entry
// chunk so dynamic imports from next/link retain exports like
// getPrefetchInterceptionContext and navigateClientSide in production builds.
const vinextClientShimChunks: Plugin = {
  name: 'vinext:client-shim-chunks',
  configEnvironment(name, config) {
    if (name !== 'client') return;
    const output = config.build?.rolldownOptions?.output;
    const outputs = Array.isArray(output) ? output : output ? [output] : [];
    for (const out of outputs) {
      const splitting = out.codeSplitting;
      if (splitting && typeof splitting === 'object' && Array.isArray(splitting.groups)) {
        splitting.groups.unshift({
          name(id) {
            if (id.replaceAll('\\', '/').includes('/vinext/dist/shims/navigation.js')) {
              return 'vinext-navigation';
            }
          },
        });
      }
    }
  },
};

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  '00000000-0000-4000-8000-000000000000';

const { d1, r2 } = hostingConfig;

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

const localBindingConfig = {
  main: 'vinext/server/fetch-handler',
  compatibility_flags: ['nodejs_compat'],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: 'site-creator-d1',
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: 'site-creator-r2',
        },
      ]
    : [],
};

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= 'false';
  process.env.WRANGLER_LOG_PATH ??= '.wrangler/logs';
  process.env.MINIFLARE_REGISTRY_PATH ??= '.wrangler/registry';

  const serverConfig = {
    host: '::',
    forwardConsole: false,
    watch: {
      ...(isCodexSeatbeltSandbox
        ? { useFsEvents: false, usePolling: true }
        : {}),
      ignored: ['**/dist/**', '**/.next/**', '**/.wrangler/**', '**/video/**'],
    },
  };

  if (process.env.MEC_TARGET === 'linode') {
    return {
      define: { 'process.env.NEXT_PUBLIC_MEC_BASE_PATH': JSON.stringify('/dummy/dummy-home') },
      css: { postcss: { plugins: [tailwindcss()] } },
      server: serverConfig,
      plugins: [vinext(), vinextClientShimChunks],
    };
  }

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import('@cloudflare/vite-plugin');

  return {
    css: { postcss: { plugins: [tailwindcss()] } },
    server: serverConfig,
    plugins: [
      vinext(),
      vinextClientShimChunks,
      sites(),
      cloudflare({
        viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] },
        config: localBindingConfig,
      }),
    ],
  };
});
