# WrayMatter Consulting website

Astro static site, all copy in Markdown under `src/content/`, deployed to Cloudflare Workers by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`. Needs the `CLOUDFLARE_API_TOKEN` repo secret.

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (serves `dist`, see `wrangler.jsonc`)

Local preview: `npm install && npm run dev`
