# WrayMatter Consulting website

Astro static site, all copy in Markdown under `src/content/`, deployed by Cloudflare Workers on every push to `main`.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (serves `dist`, see `wrangler.jsonc`)

Local preview: `npm install && npm run dev`
