import type { APIRoute } from 'astro';
import { apps } from '../data/apps';
import { AUTHOR, SITE_NAME, appUrl } from '../lib/seo';

export const prerender = true;

/** Every app page as markdown, so an assistant can answer from one fetch. */
export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.');

  const sections = apps.map((app) => {
    const license = app.openSource?.license ?? app.sourceAvailable?.license ?? 'Closed source';
    const links = app.links.map((link) => `- ${link.label}: ${link.href}`).join('\n');
    return `## ${app.name}: ${app.seo.headline}

URL: ${appUrl(app, site)}
${app.tagline} ${app.summary}

- Type: ${app.kind}
- Platforms: ${app.platforms.join(', ')}
- Status: ${app.status}
- License: ${license}
- Started: ${app.started}
- Built with: ${app.stack.join(', ')}
${links}

### The story

${app.story.join('\n\n')}

### What it does

${app.features.map((feature) => `- ${feature.title}: ${feature.body}`).join('\n')}`;
  });

  const body = `# ${SITE_NAME}

All apps by ${AUTHOR.name} (${AUTHOR.url}).

${sections.join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
