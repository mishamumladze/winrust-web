# winrust.dev

Official website for [WinRust](https://github.com/Lemxy/WinRust) — a Windows shell replacement written in Rust. The site is built with Next.js App Router APIs on [vinext](https://vinext.dev), deployed to Cloudflare Workers with Workers Response Store.

**Live:** https://winrust.dev

## Stack

- **Framework:** Next.js App Router API surface running on vinext (Vite) on Cloudflare Workers.
- **UI:** Tailwind CSS v4, Radix primitives, Lucide icons, Simple Icons for brands, Motion for the few interactive transitions.
- **Content:** all English copy lives in `messages/en.json` (organised under `pages` and `components`). next-intl formats the messages; the site currently ships one locale at the unprefixed root.
- **GitHub data:** Octokit + Zod on the server, cached for 30 minutes in Workers Response Store. Releases, assets, the installer SHA-256 manifest, contributors and recent commits refresh without a redeploy.
- **SEO:** Metadata API, canonical URLs, Open Graph/Twitter cards (`public/og`), JSON-LD, dynamic sitemap with release pages, robots and web manifest.

## Local development

Requirements: Node 22+, pnpm 12.

```powershell
pnpm install
Copy-Item .dev.vars.example .dev.vars   # add a read-only GITHUB_TOKEN for Lemxy/WinRust
pnpm dev
```

The site runs at `http://127.0.0.1:3000`. Without a token GitHub allows only 60 requests per hour; the token is read on the server and never sent to the browser.

| Script                       | What it does                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------- |
| `pnpm dev`                   | Vite/vinext dev server in workerd                                                     |
| `pnpm build`                 | Production build (Vite + Cloudflare output)                                           |
| `pnpm start`                 | Preview the production build locally                                                  |
| `pnpm check`                 | Typecheck + Vitest unit tests                                                         |
| `pnpm test`                  | Release-note, manifest and contributor logic tests                                    |
| `pnpm images`                | Regenerate responsive AVIF/WebP screenshot variants                                   |
| `pnpm og`                    | Re-render the static Open Graph cards in `public/og` (uses local Edge via Playwright) |
| `pnpm format`                | Prettier                                                                              |
| `pnpm deploy:response-store` | Deploy the Workers Response Store (only needed when its code/config changes)          |
| `pnpm deploy`                | Build and deploy the site Worker                                                      |

## How the site is put together

```text
app/                       routes: home, features, performance, download, changelog, contributors
  changelog/[tag]/         one indexable page per release, ISR
  sitemap.ts robots.ts     SEO routes
components/ui/             navbar, footer, buttons, copy/download buttons, release notes, …
components/home/           interactive component index and looks palette rail
components/changelog/       searchable release archive
components/performance/     benchmark and background-load tables
content/                   locale-neutral data: feature metadata, theme palettes, benchmarks, screenshots
i18n/server.ts             server translator backed by messages/en.json
lib/github.ts              cached GitHub snapshot + fallbacks
lib/release-notes.ts       English/Russian release-note splitting and summaries
lib/contributors.ts        merges GitHub contributors with CONTRIBUTORS.md credits
messages/en.json           all visible English copy
public/                    brand assets, screenshots, generated variants and OG cards
scripts/                   deterministic asset generators
tests/                     Vitest unit tests
```

Plain page sections stay as JSX in their `page.tsx`. Only reusable pieces live in `components/ui`, and only genuinely interactive or repeated blocks become separate components.

### GitHub data and accuracy

- `lib/github.ts` fetches repository stats, releases (paginated), contributors, commits and the CI run in parallel. Partial failures degrade to fallback UI; if both repo and releases fail the previous cache entry is kept.
- Download buttons always point at GitHub release assets. Totals labelled “WinRust.exe downloads” count only the installer asset across all releases.
- Release notes are bilingual on GitHub; `lib/release-notes.ts` keeps the English half and falls back gracefully. Notes are rendered with `react-markdown`, `remark-gfm` and `rehype-sanitize`.
- GitHub's contributors API does not count co-authored work. `lib/contributors.ts` merges API accounts with the rows in `CONTRIBUTORS.md` so credited-only people are included.
- The SHA-256 shown on `/download` is read live from the release's `manifest.txt`.

### Copy and future languages

Never hard-code visible copy. Add English strings to `messages/en.json` using the existing namespaces (`pages.*`, `components.*`). Server components call `getTranslations(namespace)` from `i18n/server.ts`; client components call `useTranslations`. When Russian is added, place a translated `messages/ru.json` next to `en.json` and add locale routing; release pages can reuse the Russian half of the release notes.

## Deployment

The repo is configured for **Cloudflare Workers** in `cloudflare.config.ts`:

- `winrust-web` — the site Worker, with custom domains `winrust.dev` and `www.winrust.dev`; `proxy.ts` redirects www to the apex.
- `winrust-web-response-store` — durable response/data cache using R2 + Durable Objects, provisioned on first deploy.
- `GITHUB_TOKEN` is a required Worker secret.

First deploy of a new environment:

```powershell
pnpm run deploy:response-store
pnpm run deploy   # builds and deploys the site Worker
```

If the Worker does not exist yet, `cf deploy` requires the secret on the first upload:
`pnpm exec cf deploy --prebuilt --secrets-file .dev.vars` (done once after `vinext-cloudflare deploy` has built the output). Later deploys simply run `pnpm run deploy`.

**GitHub Actions:** copy `.github/ci.yml.example` to `.github/workflows/ci.yml` to run typecheck, tests and a production build on every push and pull request. Pushing a workflow file needs a GitHub token with the `workflow` scope.

**Workers Builds:** in the Cloudflare dashboard, open Workers Builds → Connect and choose the GitHub repository (production branch `main`, build command `pnpm build`, deploy command `pnpm run deploy`). Connecting a repository requires the one-time Cloudflare GitHub App authorization. The Worker runtime needs `GITHUB_TOKEN` set as a secret for live GitHub data; the repository connection handles builds and deploys.

The site is live at `https://winrust.dev`; the first deployment was made from this workspace with `pnpm run deploy`.

## Assets and attribution

- The adaptive logo mark comes from [Lemxy/WinRust](https://github.com/Lemxy/WinRust) (`public/brand/winrust-logo.svg`) and is used for the site header/footer, favicon, Apple touch icon, web manifest and OG cards. Product screenshots come from the same repository (`public/screenshots/*.webp`).
- Theme palette values in `content/looks.ts` are taken from `common/src/style.rs` (`PALS`) in the WinRust repository.
- UI icons: Lucide. Brand icons: Simple Icons. Fonts: Archivo, IBM Plex Sans, IBM Plex Mono via Fontsource (self-hosted, OFL).
- Benchmark figures and product claims come from the WinRust README; keep caveats next to the numbers when editing.

## Tests

`pnpm check` runs TypeScript and 19 Vitest tests covering release-note language splitting, release summaries, manifest hash parsing, and contributor merging/sorting. `vitest.config.ts` is separate from `vite.config.ts` so tests never boot the Cloudflare plugins.

Accessibility was checked with axe-core (WCAG 2.0/2.1 A + AA) on nine page templates at 1440px and 390px with zero violations. Layout was scanned for horizontal overflow from 320px upward.
