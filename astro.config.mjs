import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel/serverless';
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// @astrojs/vercel 7.x (the Astro 4 line) only knows Node 18/20 and otherwise
// falls back to the retired nodejs18.x runtime. After the adapter has written
// the function config, pin the runtime to the Node major used for the build
// (the Vercel project setting), or 22.
function pinNodeRuntime() {
  const major = Number(process.versions.node.split('.')[0]);
  const runtime = `nodejs${[20, 22, 24].includes(major) ? major : 22}.x`;
  const dir = '.vercel/output/functions';
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const file = join(dir, name, '.vc-config.json');
    if (!existsSync(file)) continue;
    const cfg = JSON.parse(readFileSync(file, 'utf8'));
    cfg.runtime = runtime;
    writeFileSync(file, JSON.stringify(cfg, null, 2));
  }
}
const adapter = vercel();
const adapterBuildDone = adapter.hooks['astro:build:done'];
adapter.hooks['astro:build:done'] = async (options) => {
  await adapterBuildDone?.(options);
  pinNodeRuntime();
};

export default defineConfig({
  site: 'https://www.groundedtouch.de',
  // Static by default; only the homepages (booking mode) and /admin + /api/admin
  // opt out with `export const prerender = false` and run as Vercel functions.
  output: 'hybrid',
  adapter,
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) =>
        !page.includes('/long') &&
        !page.includes('/impressum') &&
        !page.includes('/datenschutz') &&
        !page.includes('/sessions-preview') &&
        !page.includes('/admin') &&
        !page.includes('/api/'),
    }),
  ],
  vite: {
    build: {
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return '_astro/styles.[hash][extname]';
            }
            return '_astro/[name].[hash][extname]';
          },
        },
      },
    },
  },
});
