// Loads the Markdown content and builds shared structured data. No copy lives here.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Service = CollectionEntry<'services'>;

export async function getSite() {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('Missing src/content/settings/site.md');
  return entry.data;
}

export async function getHome() {
  const entry = await getEntry('home', 'home');
  if (!entry) throw new Error('Missing src/content/home/home.md');
  return entry;
}

export async function getServices() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

export const servicePath = (s: Service) => `/services/${s.id}/`;

/** Plain text of a Markdown body, for meta tags and llms.txt. */
export const plain = (body = '') =>
  body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/[*_`>#]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .trim();

/** FAQ body: each "## Question" heading followed by its answer. */
export async function getFaq() {
  const entry = await getEntry('faq', 'faq');
  if (!entry) throw new Error('Missing src/content/faq/faq.md');
  const items = (entry.body ?? '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .split(/^## /m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split('\n');
      return { q: q.trim(), a: plain(rest.join('\n')).replace(/\s*\n\s*/g, ' ') };
    })
    .filter((f) => f.q && f.a);
  return { data: entry.data, items };
}

type Site = Awaited<ReturnType<typeof getSite>>;

export function orgSchema(site: Site, services: Service[]) {
  const abs = (p: string) => site.url + p;
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    identifier: { '@type': 'PropertyValue', propertyID: 'Companies House company number', value: site.companyNumber },
    url: site.url + '/',
    logo: abs('/logo.png'),
    image: abs('/og-image.png'),
    email: site.email,
    description: site.description,
    slogan: site.tagline,
    sameAs: [site.linkedin],
    founder: { '@type': 'Person', name: site.founder, jobTitle: site.founderTitle },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, availableLanguage: ['English'] },
    knowsAbout: [...new Set(services.flatMap((s) => s.data.keywords))],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${site.name} services`,
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', '@id': abs(servicePath(s)) + '#service', name: s.data.title, url: abs(servicePath(s)), description: s.data.card },
      })),
    },
  };
}

export function websiteSchema(site: Site) {
  return {
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url + '/',
    name: site.name,
    description: site.description,
    inLanguage: site.lang,
    publisher: { '@id': `${site.url}/#organization` },
  };
}

export function webPageSchema(site: Site, opts: { path: string; title: string; description: string; type?: string | string[]; about?: object }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': site.url + opts.path + '#webpage',
    url: site.url + opts.path,
    name: opts.title,
    description: opts.description,
    inLanguage: site.lang,
    isPartOf: { '@id': `${site.url}/#website` },
    ...(opts.about ? { about: opts.about } : {}),
    publisher: { '@id': `${site.url}/#organization` },
  };
}

export function breadcrumb(site: Site, items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + path })),
  };
}
