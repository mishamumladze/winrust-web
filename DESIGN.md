# DESIGN.md — Oxide & Bone

The committed visual world for winrust.dev: **a field manual for a rebuilt shell**. Warm paper, hard ink, oxidised rust, deep night plates, expanded display type, hairline rules and asymmetric grids. Real product captures are treated as figure plates; no decorative gradients, glass or ambient glows.

## Color roles

| Token                  | Value                 | Role                                                         |
| ---------------------- | --------------------- | ------------------------------------------------------------ |
| `bone`                 | `#F2EDE3`             | Default page ground                                          |
| `paper`                | `#FBF8F2`             | Alternating sections, inset panels, paper buttons            |
| `ink`                  | `#161513`             | Text, major rules, selected rows                             |
| `ink-soft`             | `#3B3630`             | Body copy on paper                                           |
| `muted`                | `#655E54`             | Captions, metadata (≥4.5:1 on bone)                          |
| `line` / `line-strong` | `#D3C9B9` / `#A79C8B` | Hairline dividers and field borders                          |
| `rust`                 | `#B7410E`             | Primary action, emphasis, links on hover                     |
| `rust-dark`            | `#8E2F08`             | Primary hover                                                |
| `rust-bright`          | `#FF7A45`             | Data emphasis on night only                                  |
| `cobalt`               | `#0B5FC5`             | Focus outline and inline content links                       |
| `cobalt-bright`        | `#6FB2FF`             | Focus outline on night                                       |
| `night` / `night-soft` | `#15110F` / `#211B17` | Screenshot plates, benchmark fields, download panels, footer |
| `night-line`           | `#38302A`             | Rules and borders inside night                               |
| `ruby`                 | `#8F1D32`             | Reserved (source material for Ruby look)                     |
| `gold`                 | `#D8A13A`             | Pending/unknown state dot                                    |
| `success`              | `#2D7450`             | Live/passing dot                                             |

Look panels in the homepage rail use each theme's own values from `content/looks.ts` (sourced from WinRust `common/src/style.rs`), not the site palette.

## Typography

Self-hosted via Fontsource packages.

- **Archivo Variable** (`font-stretch` 100–118%, weight 700–800, tracking −0.03 to −0.04em): every headline and big number. `.display` / `.display-condensed` / `.display-medium`.
- **IBM Plex Sans Variable**: body copy. Measure 54–68ch. Base 16px, section ledes ~17–18px at 1.6–1.75 line-height.
- **IBM Plex Mono** 400/500: real data only — version tags, hashes, benchmark figures, table headers, keycaps, commands, metadata captions. Uppercase tracked labels only where they label data (`.data-label` / Tailwind `font-mono uppercase`), never as a decorative eyebrow above every heading.

Display sizes are fluid with `clamp()` and cap at 5.85rem on the home hero. Mobile hero minimum 2.7rem so “Your Windows,” and “minus the bloat.” wrap cleanly.

## Layout and spacing

- `.shell`: `width: min(100% - (clamp(1.25rem, 4vw, 3.5rem) * 2), 90rem)`.
- `.section`: `clamp(4rem, 6.5vw, 6.25rem)` block padding. `.section-tight`: `clamp(2.5rem, 5vw, 4.5rem)`.
- Primary page rhythm: split header lede with breadcrumbs → section → alternating ground (bone / paper / night / rust). Hairline `border-line` between content blocks, full `border-ink` for top rules.
- 12-column grids on desktop; grids that contain wide tables or code use `grid-cols-1` on mobile plus `min-w-0` children so scroll containers never widen the page.
- Cards are not the default container. Recurring patterns: ruled lists, data ledgers, two-column article + sticky aside, dark figure plates, three-column hairline install paths, hairline contributor matrix.

## Components (`components/ui`)

- `Button` / `buttonVariants`: CVA variants `primary` (rust fill, paper text, 2px radius), `secondary` (ink border → ink fill), `inverse` (paper fill on dark/rust), `outlineLight` (paper border on dark), `quiet` (text link). Sizes sm 36px, md 44px, lg 52px.
- `DownloadButton`: external link to GitHub Releases with download icon and screen-reader new-tab note.
- `CopyButton`: clipboard + Sonner toast, light/dark tones, optional icon-only; used for hashes, commands, code.
- `Navbar`: 72px sticky bone bar, 1px bottom rule, logo + four text links + Download. Active link is marked by a 2px rust underline (`NavLinks`).
- `MobileNav`: Radix Dialog sheet from the right on night, large Archivo links, full-width Download, GitHub/Discord.
- `Footer`: night ground, brand + tagline + Download/Discord, three link columns, legal/disclaimer row.
- `Screenshot` (AVIF/WebP `<picture>` with generated widths), `ReleaseNotes` (sanitized Markdown), `IntlProvider`, `JsonLd`.
- Page-specific interactive blocks live outside `ui`: `components/home/feature-index` (ruled list + screenshot preview crossfade, Motion), `components/home/looks-rail` (Radix Tabs rendered in each look's own palette), `components/changelog/changelog-explorer` (deferred search filtering).

## Motion

- One authored hero entrance: `.motion-rise` (18px rise, 760ms `cubic-bezier(.16,1,.3,1)`) and `.motion-plate` (24px rise + 0.985 scale, 900ms) with 90ms stagger via `--motion-delay`.
- Component index preview crossfades with Motion keyed on active component (reduced motion respected via `useReducedMotion`).
- Looks rail panel animates in with `look-in` when a tab becomes active.
- Mobile sheet slides 320ms out-expo; overlay fades. Details chevrons rotate 180ms.
- All animation collapses to 0.01ms under `prefers-reduced-motion: reduce`.

## Interaction and browser surfaces

- Focus: 2px cobalt outline with 3px offset; cobalt-bright on `.on-dark`; paper on `.on-rust`.
- Selection: rust background, paper text. Scrollbars: rust thumb on `#E5DCCF` track. Fonts are tabular for numeric data via `.tabular`.
- Links use `text-underline-offset: .2em`; quiet links underline at 35% currentColor and resolve on hover.
- Details/summary FAQ rows use a rotating chevron, no default triangle.
- Skip link appears top-left on focus.

## Surface notes

- **Night plates:** flat `#15110F`; no blur. The hero taskbar screenshot sits directly in the plate with 8–12px padding and a soft wide shadow below the plate.
- **Rust field:** closing CTA and performance CTA are full-bleed `#B7410E` with paper text; primary button switches to `inverse` paper fill.
- **Release pages:** 8/4 split; sidebar night panel with tag, size, downloads and two buttons; mobile shows the sidebar first. Release body uses `.release-notes` typography; code blocks go night, tables scroll horizontally inside the article.
- **No custom icons:** Lucide outline icons; Simple Icons for GitHub, Discord, Rust, Cloudflare. The adaptive WinRust logo mark comes from the WinRust repo and drives the header/footer mark, favicon, Apple touch icon, manifest and OG cards. The site ships a light and dark theme (system preference by default, toggle persisted in `localStorage`); dark plates and rust callouts keep their original light-on-dark palette.
- **Assets:** screenshots generated by `scripts/generate-images.mjs` (AVIF q52 + WebP q80 at widths up to original size); OG cards rendered by `scripts/generate-og.mjs` at 1200×630 from the same palette and fonts.

## Craft floor checks

- Contrast: body/captions muted on bone, paper on night, paper/70+ on night, paper on rust all ≥4.5:1 for body text; large display numerals exceed 3:1. Do not lighten `muted` or `paper/50` text used for body copy.
- Spacing: utility spacing wins over element resets because all custom CSS lives in `@layer base`; keep new custom rules in that layer.
- No horizontal overflow from 320px up on any page; wide tables live in `.scroll-x` regions with `tabIndex={0}`; avoid `sr-only` spans inside wide table headers (their absolute position can widen the document).
- Every page has one `h1`, semantic landmarks, and working focus order. Interactive previews are marked `aria-hidden` when they duplicate link text.
- **No breadcrumbs and no eyebrow labels above page titles.** Headers begin directly with the `h1` (and its supporting lede). Breadcrumb JSON-LD stays in structured data for search engines, but never renders as a visible row.
