import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const settings = defineCollection({
  loader: md('settings'),
  schema: z.object({
    name: z.string(),
    legalName: z.string(),
    url: z.string().url(),
    email: z.string(),
    locale: z.string(),
    lang: z.string(),
    themeColor: z.string(),
    tagline: z.string(),
    shortDescription: z.string(),
    description: z.string(),
  }),
});

const step = z.object({
  icon: z.enum(['search', 'clipboard', 'layers', 'chart']),
  title: z.string(),
  tag: z.string().optional(),
  text: z.string(),
  outLabel: z.string(),
  out: z.string(),
  note: z.string().optional(),
  highlight: z.boolean().optional(),
});

const home = defineCollection({
  loader: md('home'),
  schema: z.object({
    seoTitle: z.string(),
    metaDescription: z.string(),
    keywords: z.array(z.string()).default([]),
    h1: z.string(),
    h1Accent: z.string(),
    servicesTitle: z.string(),
    servicesIntro: z.string(),
    trustLabel: z.string(),
    platforms: z.array(z.string()),
    methodTitle: z.string(),
    methodIntro: z.string(),
    steps: z.array(step),
    outcomesLabel: z.string(),
    outcomesTitle: z.string(),
    outcomesIntro: z.string(),
    outcomes: z.array(z.object({ title: z.string(), text: z.string() })),
    aboutLabel: z.string(),
    aboutText: z.string(),
    aboutLink: z.string(),
    contactTitle: z.string(),
    contactIntro: z.string(),
    pricingNote: z.string(),
  }),
});

const services = defineCollection({
  loader: md('services'),
  schema: z.object({
    order: z.number(),
    menu: z.string(),
    label: z.string(),
    cardTitle: z.string().optional(),
    title: z.string(),
    seoTitle: z.string(),
    metaDescription: z.string(),
    card: z.string(),
    layout: z.enum(['light', 'images', 'dark', 'panel']),
    capabilities: z.array(
      z.object({
        icon: z.string().optional(),
        art: z.number().min(1).max(4).optional(),
        title: z.string(),
        text: z.string(),
      })
    ),
    aside: z.object({ label: z.string(), text: z.string() }).optional(),
    cta: z.string(),
    keywords: z.array(z.string()).default([]),
  }),
});

const faq = defineCollection({
  loader: md('faq'),
  schema: z.object({
    seoTitle: z.string(),
    metaDescription: z.string(),
    keywords: z.array(z.string()).default([]),
    label: z.string(),
    title: z.string(),
    intro: z.string(),
    ctaTitle: z.string(),
    ctaText: z.string(),
  }),
});

export const collections = { settings, home, services, faq };
