// Builds llms.txt and llms-full.txt from the Markdown content.
import { getSite, getHome, getServices, getFaq, servicePath, plain } from './data';

export async function buildLlms(full: boolean) {
  const site = await getSite();
  const home = await getHome();
  const services = await getServices();
  const faq = await getFaq();

  const header = `# ${site.name}

> ${site.description}

${site.name} is an independent, vendor-neutral technology consultancy for executive teams. It advises on and delivers change in ${services.length} disciplines: ${services.map((s) => s.data.label).join(', ')}. Engagements start with a short, fixed-scope ${home.data.steps[0]?.title ?? 'diagnostic'}, and every engagement is scoped and quoted individually.
`;

  if (!full) {
    return `${header}
## Services

${services.map((s) => `- [${s.data.title}](${site.url}${servicePath(s)}): ${s.data.card}`).join('\n')}

## Key pages

- [Home](${site.url}/): overview, engagement approach and contact form
- [FAQs](${site.url}/faq/): answers on scope, platforms, pricing and getting started
- [Full text for AI assistants](${site.url}/llms-full.txt)

## Contact

- Email: ${site.email}
- Book a consultation: ${site.url}/#contact
`;
  }

  return `${header}
${plain(home.body)}

# Services

${services
  .map(
    (s) =>
      `## ${s.data.title}\nURL: ${site.url}${servicePath(s)}\n\n${plain(s.body)}\n\n${s.data.capabilities.map((c) => `- **${c.title}**: ${c.text}`).join('\n')}\n\n${s.data.cta}\n`
  )
  .join('\n')}
# How engagements work

${home.data.steps.map((st, i) => `${i + 1}. **${st.title}**${st.tag ? ` (${st.tag})` : ''}: ${st.text} ${st.outLabel}: ${st.out}.`).join('\n')}

# Outcomes

${home.data.outcomes.map((o) => `- **${o.title}**: ${o.text}`).join('\n')}

# Frequently asked questions

${faq.items.map((f) => `## ${f.q}\n\n${f.a}\n`).join('\n')}
# Contact

Email ${site.email} or use the form at ${site.url}/#contact.
`;
}
