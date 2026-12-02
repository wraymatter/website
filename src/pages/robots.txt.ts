import type { APIRoute } from 'astro';
import { getSite } from '../lib/data';

const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot', 'meta-externalagent', 'DuckAssistBot', 'MistralAI-User'];

export const GET: APIRoute = async () => {
  const site = await getSite();
  const body = `# ${site.name} welcomes search engines and AI assistants.
User-agent: *
Allow: /
Disallow: /404

${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${site.url}/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
