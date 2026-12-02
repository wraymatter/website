# WrayMatter Consulting website

Static Astro site, hosted on Cloudflare Workers (static assets, config in `wrangler.jsonc`). Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes the live site. Cloudflare's own Git builds are not used.
Layout comes from the gnosis template; every word of copy lives in Markdown.

## How Claude works on this repo

- Do the whole job yourself: edit, build, commit and push straight to `main`. No branches, no pull requests.
- Always run `npm run build` before committing. Never push a failing build.
- After pushing, start the deploy yourself with `gh workflow run deploy.yml -R wraymatter/website --ref main` and wait for it with `gh run watch`. GitHub's push trigger can arrive many minutes late; the workflow always builds the newest `main`, so a late run is harmless.
- Keep commits small and described in plain English (e.g. "Reword the data sovereignty intro").
- Ask before deleting pages or services.

## Where things live

All copy is Markdown in `src/content/`. Change wording there, never in `.astro` or `.ts` files.

| What | Where |
|---|---|
| Site name, address, email, tagline, descriptions | `src/content/settings/site.md` |
| Home page (hero, steps, outcomes, about, contact copy) | `src/content/home/home.md` (hero intro is the body) |
| Services (one file each; file name is the URL) | `src/content/services/*.md` (intro is the body, capabilities in frontmatter) |
| FAQs (each `## Question` heading plus its answer) | `src/content/faq/faq.md` |
| Colours (WrayMatter blue, gold, gray) | `src/styles/global.css` (`:root` tokens only) |
| Page structure | `src/layouts/Base.astro`, `src/pages/` |
| Sitemap, robots.txt, llms.txt, manifest | generated from the Markdown by `src/pages/*.ts` |
| Security headers | `public/_headers` |

Optional blocks on a service page, all in its frontmatter: `stats` (research figures), `flow` (a numbered step diagram), `compare` (before and after) and `example` (an illustrative scenario). The home page has the hero questions, track-record stats, the "why projects fail" diagram, scenarios and principles. Small shared labels live under `labels` in `site.md`.

To add a service, copy a file in `src/content/services/`, change `order` and the frontmatter. It appears in the menus, home page, footer, sitemap and llms.txt automatically. Service `layout` is one of `light`, `images`, `dark` or `panel`; icon names are in `src/lib/icons.ts`.

## Rules

- **Writing style:** UK English. Plain, direct, no hype. Never use em dashes.
- **Offer:** all work is bespoke. Never publish prices, packages, tiers or bundles. The call to action is a briefing or consultation via the contact form or email.
- **No fabrication:** never invent clients, case studies, testimonials, figures or credentials. Only use facts Jon has supplied.
- **Stats:** only figures from published research, each with its source named and linked. Check the figure against the source before adding it.
- **Examples:** scenarios are illustrations of how we would approach a typical situation, and the page says so. Never present one as a client.
- **Privacy:** no cookies, analytics, trackers, CDNs or third-party scripts. Fonts are self-hosted. The contact form stores nothing; it opens the visitor's email app.
- **Security policy:** `public/_headers` allows one inline script by hash. If you change the inline script in `Base.astro`, update the hash.
- Mobile layout must work at phone width with no sideways scroll.

## SEO

- Page URLs end with a slash (`/faq/`, `/services/<id>/`). Keep links, canonicals and the sitemap that way; Cloudflare redirects the slashless form.
- The sitemap's `lastmod` comes from each page's last git commit, so only commit content changes when the content really changes.
- Every deploy pings IndexNow (Bing and others) using the key file in `public/`. Don't delete that file.
- The social share image is `public/og-image.png` (1200 x 630); regenerate it if the tagline changes.

## Feedback format

Feedback is given per page and per section (name the page and the section heading). For each, note: wording, what to remove, what to add, styling, where a diagram beats text, and mobile issues. Apply every point, then report what changed per page.

## Still to confirm

- `url` and `email` in `src/content/settings/site.md`.
