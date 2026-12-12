import type { AppEntry } from '../data/apps';

export const SITE_NAME = 'Apps by Isaac Martinez';
export const SITE_DESCRIPTION =
  'Mac apps, desktop apps, command-line tools and web products designed and built end to end by Isaac Martinez. Many of them open source.';

export const AUTHOR = {
  name: 'Isaac Martinez',
  url: 'https://www.isaacmartinez.dev',
  sameAs: [
    'https://www.isaacmartinez.dev',
    'https://github.com/isaacismaelx14',
    'https://www.linkedin.com/in/isaacismaelx14/',
    'https://twitter.com/isaacismaelx14',
  ],
};

/** SPDX ids used in apps.ts, mapped to their canonical license pages. */
const LICENSE_URLS: Record<string, string> = {
  MIT: 'https://opensource.org/license/mit',
  'AGPL-3.0': 'https://www.gnu.org/licenses/agpl-3.0.html',
};

/** Astro.site, or a build error if astro.config has no `site`. */
export function requireSite(site: URL | undefined): URL {
  if (!site) throw new Error('`site` must be set in astro.config.');
  return site;
}

export const appUrl = (app: AppEntry, site: URL) => new URL(`/${app.slug}/`, site).href;
export const ogImageUrl = (slug: string, site: URL) => new URL(`/og/${slug}.png`, site).href;

const personRef = { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url };

export function softwareApplicationLd(app: AppEntry, site: URL) {
  const download = app.links.find((link) => link.label === 'Download');
  const license = app.openSource?.license;
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    alternateName: app.seo.headline,
    description: app.summary,
    url: appUrl(app, site),
    image: ogImageUrl(app.slug, site),
    applicationCategory: app.seo.category,
    operatingSystem: app.platforms.join(', '),
    author: personRef,
    creator: personRef,
    ...(app.icon && { thumbnailUrl: new URL(app.icon, site).href }),
    ...(app.screenshots.length > 0 && { screenshot: app.screenshots.map((s) => new URL(s.src, site).href) }),
    ...(download && { downloadUrl: download.href }),
    ...(license && LICENSE_URLS[license] && { license: LICENSE_URLS[license] }),
    // Only open-source apps are free to use as published; the rest have no public pricing yet.
    ...(app.openSource && { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }),
    sameAs: app.links.map((link) => link.href),
    keywords: app.stack.join(', '),
  };
}

export function breadcrumbLd(app: AppEntry, site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Apps', item: new URL('/', site).href },
      { '@type': 'ListItem', position: 2, name: app.name, item: appUrl(app, site) },
    ],
  };
}

export function homeLd(apps: AppEntry[], site: URL) {
  const home = new URL('/', site).href;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: home,
      description: SITE_DESCRIPTION,
      inLanguage: 'en',
      author: personRef,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: AUTHOR.name,
      url: AUTHOR.url,
      jobTitle: 'Full-Stack Software Engineer',
      sameAs: AUTHOR.sameAs,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: SITE_NAME,
      itemListElement: apps.map((app, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: appUrl(app, site),
        name: app.name,
      })),
    },
  ];
}
