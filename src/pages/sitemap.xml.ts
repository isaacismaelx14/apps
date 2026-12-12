import type { APIRoute } from 'astro';
import { apps } from '../data/apps';
import { appUrl } from '../lib/seo';

export const prerender = true;

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('`site` must be set in astro.config.');

  const home = `  <url>\n    <loc>${new URL('/', site).href}</loc>\n  </url>`;
  const pages = apps.map((app) => {
    const images = app.screenshots
      .map(
        (shot) =>
          `    <image:image>\n      <image:loc>${new URL(shot.src, site).href}</image:loc>\n    </image:image>`,
      )
      .join('\n');
    return [`  <url>`, `    <loc>${escape(appUrl(app, site))}</loc>`, images, `  </url>`].filter(Boolean).join('\n');
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[home, ...pages].join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
