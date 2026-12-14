# apps.isaacmartinez.dev

The catalog of apps, CLIs and web products I build. Each app has a detail page with its story, features and screenshots.

Built with Astro and Tailwind CSS 4. App data lives in `src/data/apps.ts`; covers are drawn in HTML/CSS by `src/components/Cover.astro`.

## Feed

`/api/apps.json` exposes the catalog (version 1) for other sites. The portfolio at isaacmartinez.dev reads it at build time. After each production deploy (the "Vercel" commit status on main), a GitHub Action calls the portfolio's Vercel deploy hook (`PORTFOLIO_DEPLOY_HOOK` secret) so it rebuilds with the latest data.

## Commands

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # static output in dist/
```

## Share images

`public/og/` holds the 1200x675 share images, rendered from the covers by `scripts/render-og.sh`. Re-run it after changing a cover, name or tagline.
