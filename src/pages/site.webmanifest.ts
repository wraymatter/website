import type { APIRoute } from 'astro';
import { getSite } from '../lib/data';

export const GET: APIRoute = async () => {
  const site = await getSite();
  const manifest = {
    name: site.name,
    short_name: 'WrayMatter',
    start_url: '/',
    display: 'browser',
    background_color: '#0c2f4f',
    theme_color: site.themeColor,
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
};
