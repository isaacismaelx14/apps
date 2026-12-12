import type { APIRoute } from 'astro';
import { apps } from '../data/apps';
import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, appUrl } from '../lib/seo';

export const prerender = true;

/** llms.txt (https://llmstxt.org): a plain-markdown map of the site for AI assistants. */
export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.');
  const line = (app: (typeof apps)[number]) => {
    const license = app.openSource ? `open source (${app.openSource.license})` : app.status.toLowerCase();
    return `- [${app.name}](${appUrl(app, site)}): ${app.seo.headline}. ${app.summary} ${app.kind} for ${app.platforms.join(', ')}; ${license}.`;
  };

  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

Every app here is designed, built and maintained by ${AUTHOR.name} (${AUTHOR.url}). Each page covers what the app does, the story behind it, its stack and its links.

## Apps

${apps.map(line).join('\n')}

## More

- [Full text of every app page](${new URL('/llms-full.txt', site).href}): stories, features and stack in one file.
- [JSON feed](${new URL('/api/apps.json', site).href}): the same catalog as structured data.
- [About the author](${AUTHOR.url})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
