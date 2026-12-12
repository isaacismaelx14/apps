import type { APIRoute } from 'astro';
import { apps } from '../../data/apps';

/**
 * Public feed of the catalog, prerendered to /api/apps.json at build time.
 * Consumers (the portfolio) read it during their own build. Bump `version`
 * on any breaking change to the shape below.
 */
export const prerender = true;

export const GET: APIRoute = ({ site, url }) => {
  if (!site) throw new Error('`site` must be set in astro.config to build absolute URLs.');
  // In dev, point at the local server so a consumer running locally can load icons.
  const origin = import.meta.env.DEV ? url.origin : site;
  const absolute = (path: string) => new URL(path, origin).href;

  const body = {
    version: 1,
    apps: apps.map((app) => ({
      slug: app.slug,
      name: app.name,
      url: absolute(`/${app.slug}/`),
      tagline: app.tagline,
      summary: app.summary,
      es: app.es,
      kind: app.kind,
      platforms: app.platforms,
      status: app.status,
      featured: app.featured ?? false,
      icon: app.icon ? absolute(app.icon) : null,
      brand: { ground: app.brand.ground, ink: app.brand.ink, accent: app.brand.accent },
      openSource: app.openSource ?? null,
      sourceAvailable: app.sourceAvailable ?? null,
      links: app.links,
      stack: app.stack,
      started: app.started,
    })),
  };

  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
