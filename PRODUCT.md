# PRODUCT.md — winrust.dev

## Product truth

WinRust is an official, maintainer-approved website for **WinRust**, a Windows shell replacement written in Rust. WinRust rebuilds the Windows taskbar, File Explorer, NTFS search, Task Manager, disk cleaner and built-in tools as native Win32 programs that ship in one installer. Source lives at `github.com/Lemxy/WinRust` under MIT OR Apache-2.0. Installing is reversible: WinRust saves affected Windows values and restores them on uninstall.

The installer is not code-signed yet, so SmartScreen may warn. The site must say this plainly wherever a download is offered.

## Audience and job

Windows power users, developers and tinkerers who want a faster, lighter shell and are suspicious of AI-generated marketing fluff. In the first viewport they must understand what WinRust is, what it replaces, that it is native Rust and reversible, and how to download it or try the bar for 15 minutes without installing.

## Non-negotiables

- Every product claim, benchmark, version, date, file size, hash, download count and contributor comes from the WinRust repository/GitHub live data. No invented features, ratings, reviews or telemetry claims.
- Downloads always go to GitHub Releases. Totals labelled “WinRust.exe downloads” count only that asset across releases.
- Only English ships today. Visible copy lives in `messages/en.json` under `pages.*` and `components.*`; no Russian is authored until the maintainer's translation tool supplies it.
- Real WinRust screenshots and the existing logo/favicon are used unchanged; no custom icons (Lucide + Simple Icons only).
- Benchmark caveats stay next to the numbers: one machine, one run, orders of magnitude.
- The site is official; `winrust.com` is not. www redirects to the apex `winrust.dev`.

## Surfaces

- `/` — positioning, component index, benchmark proof, nine-look palette rail, three install paths, live GitHub board, closing download CTA.
- `/features` and `/features/[slug]` — seven grouped component pages, each with what it does, keys/commands, what it changes in Windows and a note.
- `/performance` — full measured table, caveats and background-load table.
- `/download` — live latest release, SHA-256 verification, install paths, honest unsigned-installer guidance, requirements, older releases, FAQ.
- `/changelog` and `/changelog/[tag]` — live release archive with search and indexable release pages.
- `/contributors` — maintainers, merged contributor wall, recent commits, ways to contribute, Discord/GitHub.
- 404, sitemap, robots, web manifest.

## Operating notes

- GitHub data is cached for 30 minutes in Workers Response Store; pages degrade gracefully when GitHub is unavailable.
- Deployment: Cloudflare Workers (`winrust-web`) + Response Store (`winrust-web-response-store`), account `MMike`, domains `winrust.dev` / `www.winrust.dev`.
