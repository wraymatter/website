# Wraymatter website

Static Astro site, hosted on Cloudflare Pages. Every push to `main` rebuilds and publishes the live site.

## How Claude works on this repo

- Do the whole job yourself: edit, build, commit and push straight to `main`. No branches, no pull requests.
- Always run `npm run build` before committing. Never push a failing build.
- Keep commits small and described in plain English (e.g. "Update Pack A price to £59").
- Ask before deleting pages or packs.

## Where things live

| What | Where |
|---|---|
| Site name, tagline, contact email | `src/site.ts` |
| Colours, fonts, spacing | `src/styles/global.css` (`:root` tokens only) |
| Packs (title, price, contents, checkout link) | `src/content/packs/*.md` |
| Home page | `src/pages/index.astro` |
| Hire us page | `src/pages/hire.astro` |
| Privacy page | `src/pages/privacy.astro` |
| Header, footer, page meta | `src/layouts/Base.astro` |
| Security headers | `public/_headers` |

To add a pack, copy an existing file in `src/content/packs/` and change the frontmatter. It appears on the home page and gets its own page at `/packs/<file-name>` automatically.

## Rules

- **Writing style:** UK English. Plain, direct, no hype. Never use em dashes.
- **Offer:** packs are digital only, instant download, no calls. Hiring Wraymatter is the fallback for people who get stuck, never the main pitch.
- **Privacy is the product:** no cookies, analytics, trackers, third-party fonts, CDNs or embedded scripts. Use system fonts. If something would need a cookie banner, don't add it.
- **Forms:** none yet. If one is added, nothing is stored on the site; submissions go straight to the CRM, with a spam check and privacy tick.
- **Placeholders** are written as `[LIKE THIS]`. Never invent a value to fill one; leave it and list it when reporting back.
- Mobile layout must work at phone width with no sideways scroll.

## Feedback format

Feedback is given per page and per section (name the page and the section heading). For each, note: wording, what to remove, what to add, styling, where a diagram beats text, and mobile issues. Apply every point, then report what changed per page.

## SEO

- Long content goes on the site first; social posts link back to it (link in the first comment on LinkedIn, not the post).
- Keep `public/robots.txt` describing the company.
- Use the same business name and description everywhere it is listed.
