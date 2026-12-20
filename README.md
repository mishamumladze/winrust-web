# winrust.dev

A clean-slate holding page for **winrust.dev**, replacing the previous WinRust site.

The site is a single static page: no first-party JavaScript, no build step, and no external assets. It adapts to light/dark mode and includes a matching 404 page. (Cloudflare's zone-level Web Analytics beacon is allowed by the CSP if it is enabled on the zone.)

## Stack

- Static HTML + CSS in `site/`
- Self-hosted **Instrument Serif** and **IBM Plex Mono** (SIL OFL, licenses in `site/fonts/`)
- Cloudflare Workers Static Assets, deployed with `cf`
- No runtime dependencies; `cf` is the only dev dependency

## Structure

```text
site/                     everything uploaded to Cloudflare
  index.html              coming-soon page
  404.html                matching not-found page
  styles.css              all styling, themes, grid and motion
  favicon.svg             new mark
  og.png                  1200×630 social card
  robots.txt
  sitemap.xml
  _headers                security headers, CSP and cache policy
  fonts/                  self-hosted woff2 files + OFL licenses
scripts/
  serve.mjs               zero-dependency local preview server
  check.mjs               smoke checks for links, assets and old content
cloudflare.config.ts      Worker `winrust-web`, assets-only, winrust.dev + www
```

## Local development

Requires Node 22+ and pnpm 12+.

```powershell
pnpm install
pnpm dev
```

Open `http://127.0.0.1:4173`. To use another port: `node scripts/serve.mjs 8080`.

```powershell
pnpm check
```

`pnpm check` verifies required assets exist, local links resolve, dark mode/reduced-motion rules are present, and old WinRust content is gone.

## Deploying

The Worker is an assets-only Cloudflare Worker named `winrust-web`. It keeps the custom domains `winrust.dev` and `www.winrust.dev`.

```powershell
pnpm deploy:dry   # validate the static assets build without uploading
pnpm deploy       # deploy ./site to Cloudflare
```

The old `winrust-web-response-store` Worker and its R2 bucket are no longer used by this site.

## Editing

- Page copy: `site/index.html` and `site/404.html`
- Colors, type, spacing, motion: CSS custom properties at the top of `site/styles.css`
- Social card: replace `site/og.png` (1200×630)
- If you add analytics, forms, or scripts later, update the Content-Security-Policy in `site/_headers` — scripts are restricted to self plus Cloudflare Insights right now.

The previous WinRust website remains available in Git history, but its routes, assets, data, and dependencies have been removed from the current tree.
