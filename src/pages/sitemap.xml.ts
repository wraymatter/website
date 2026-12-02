import type { APIRoute } from 'astro';
import { getSite, getServices, servicePath } from '../lib/data';

export const GET: APIRoute = async () => {
  const site = await getSite();
  const services = await getServices();
  const today = new Date().toISOString().slice(0, 10);
  const urls: [string, string, string][] = [
    ['/', '1.0', 'weekly'],
    ...services.map((s) => [servicePath(s), '0.9', 'monthly'] as [string, string, string]),
    ['/faq', '0.8', 'monthly'],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr, cf]) => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod><changefreq>${cf}</changefreq><priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
