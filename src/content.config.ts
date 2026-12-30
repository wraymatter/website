import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const settings = defineCollection({
  loader: md('settings'),
  schema: z.object({
    name: z.string(),
    legalName: z.string(),
    companyNumber: z.string(),
    registeredIn: z.string(),
    url: z.string().url(),
    email: z.string(),
    bookingUrl: z.string().url(),
    linkedin: z.string().url(),
    founder: z.string(),
    founderTitle: z.string(),
    areaServed: z.array(z.string()),
    locale: z.string(),
    lang: z.string(),
    themeColor: z.string(),
    tagline: z.string(),
    shortDescription: z.string(),
    description: z.string(),
    labels: z.object({
      newTab: z.string(),
      serviceStats: z.string(),
      exampleNote: z.string(),
      exampleSituation: z.string(),
      exampleApproach: z.string(),
      exampleResult: z.string(),
      scenarioQuestion: z.string(),
      scenarioHelp: z.string(),
      scenarioLink: z.string(),
      failSourcePrefix: z.string(),
    }),
  }),
});

// A figure from published research. Every stat must carry its source and a link to it.
const stat = z.object({ figure: z.string(), text: z.string(), source: z.string(), url: z.string().url() });
// A step-by-step diagram, drawn as numbered boxes joined by arrows.
const flow = z.object({ label: z.string(), title: z.string(), intro: z.string().optional(), steps: z.array(z.object({ title: z.string(), text: z.string() })) });
// A side-by-side comparison: how it usually goes, and how it goes with a plan.
const compare = z.object({
  label: z.string(),
  title: z.string(),
  before: z.object({ title: z.string(), points: z.array(z.string()) }),
  after: z.object({ title: z.string(), points: z.array(z.string()) }),
});
// An illustrative scenario. Never a real client unless Jon has supplied it.
const example = z.object({ label: z.string(), title: z.string(), situation: z.string(), approach: z.array(z.string()), result: z.string() });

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
    questionsLabel: z.string(),
    questions: z.array(z.string()),
    statsLabel: z.string(),
    statsTitle: z.string(),
    statsIntro: z.string(),
    stats: z.array(stat),
    failLabel: z.string(),
    failTitle: z.string(),
    failIntro: z.string(),
    failCausesTitle: z.string(),
    failAnswersTitle: z.string(),
    failures: z.array(z.object({ cause: z.string(), answer: z.string() })),
    failSource: z.object({ text: z.string(), url: z.string().url() }),
    scenariosLabel: z.string(),
    scenariosTitle: z.string(),
    scenariosIntro: z.string(),
    scenarios: z.array(z.object({ service: z.string(), situation: z.string(), question: z.string(), help: z.string() })),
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
    principlesLabel: z.string(),
    principlesTitle: z.string(),
    principles: z.array(z.object({ icon: z.string(), title: z.string(), text: z.string() })),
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
    stats: z.array(stat).default([]),
    flow: flow.optional(),
    compare: compare.optional(),
    example: example.optional(),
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
