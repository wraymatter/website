import type { APIRoute } from 'astro';
import { execFileSync } from 'node:child_process';
import { getSite, getServices, servicePath } from '../lib/data';

// lastmod is the date the page's Markdown last changed in git, so search engines can trust it.
// Google ignores priority and changefreq, so they are left out.
function lastChanged(...files: string[]) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files], { encoding: 'utf8' }).trim();
    if (out) return out;
  } catch {}
  return new Date().toISOString().slice(0, 10);
}

export const GET: APIRoute = async () => {
  const site = await getSite();
  const services = await getServices();
  const c = 'src/content';
  const urls: [string, string][] = [
    ['/', lastChanged(`${c}/home`, `${c}/settings`)],
    ...services.map((s) => [servicePath(s), lastChanged(`${c}/services/${s.id}.md`)] as [string, string]),
    ['/faq/', lastChanged(`${c}/faq`)],
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `  <url><loc>${site.url}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
