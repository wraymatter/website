import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.wraymatter.com',
  output: 'static',
  build: { format: 'directory' },
  // Keep scripts as files so the Content-Security-Policy in public/_headers can stay strict.
  vite: { build: { assetsInlineLimit: 0 } },
});
