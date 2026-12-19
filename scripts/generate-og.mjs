import { chromium } from "@playwright/test";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Renders the static Open Graph cards in public/og from the same design tokens as the site.
const root = process.cwd();
const outDir = path.join(root, "public", "og");
const tmpDir = path.join(root, ".impeccable", "og");
mkdirSync(outDir, { recursive: true });
mkdirSync(tmpDir, { recursive: true });

const messages = JSON.parse(readFileSync(path.join(root, "messages", "en.json"), "utf8"));
const font = (pkg, file) => pathToFileURL(path.join(root, "node_modules", pkg, "files", file)).href;
const logoUrl = pathToFileURL(path.join(root, "public", "brand", "winrust-logo.svg")).href;

const fonts = `
  @font-face { font-family: "Archivo"; font-weight: 100 900; font-stretch: 62% 125%; src: url("${font("@fontsource-variable/archivo", "archivo-latin-wdth-normal.woff2")}") format("woff2"); }
  @font-face { font-family: "Plex Sans"; font-weight: 100 700; src: url("${font("@fontsource-variable/ibm-plex-sans", "ibm-plex-sans-latin-wght-normal.woff2")}") format("woff2"); }
  @font-face { font-family: "Plex Mono"; font-weight: 500; src: url("${font("@fontsource/ibm-plex-mono", "ibm-plex-mono-latin-500-normal.woff2")}") format("woff2"); }
`;

function card({ title, subtitle, meta, theme = "bone" }) {
  const dark = theme === "night";
  const rust = theme === "rust";
  const bg = dark ? "#15110f" : rust ? "#b7410e" : "#f2ede3";
  const fg = dark || rust ? "#fbf8f2" : "#161513";
  const soft = dark ? "rgba(251,248,242,0.72)" : rust ? "rgba(251,248,242,0.82)" : "#3b3630";
  const line = dark ? "#38302a" : rust ? "rgba(251,248,242,0.35)" : "#d3c9b9";

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${fonts}
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { width: 1200px; height: 630px; }
    body { background: ${bg}; color: ${fg}; font-family: "Plex Sans", sans-serif; padding: 46px 56px 42px; display: flex; flex-direction: column; justify-content: space-between; }
    .top { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid ${line}; padding-bottom: 20px; }
    .brand { display: flex; align-items: center; gap: 14px; font-family: "Archivo"; font-weight: 800; font-stretch: 112%; font-size: 30px; letter-spacing: -0.04em; }
    .brand img { width: 40px; height: 40px; }
    .domain { font-family: "Plex Mono"; font-size: 16px; letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.62; }
    h1 { font-family: "Archivo"; font-weight: 800; font-stretch: 118%; font-size: 86px; line-height: 0.94; letter-spacing: -0.04em; max-width: 1020px; text-wrap: balance; }
    .bottom { display: flex; align-items: flex-end; justify-content: space-between; gap: 40px; }
    p { max-width: 700px; font-size: 23px; line-height: 1.42; color: ${soft}; }
    .tag { flex-shrink: 0; font-family: "Plex Mono"; font-size: 15px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; padding: 9px 13px; border: 1px solid ${line}; color: ${soft}; }
  </style></head><body>
    <div class="top"><div class="brand"><img src="${logoUrl}" alt="">WinRust</div><div class="domain">winrust.dev</div></div>
    <h1>${title}</h1>
    <div class="bottom"><p>${subtitle}</p>${meta ? `<span class="tag">${meta}</span>` : ""}</div>
  </body></html>`;
}

const featureMeta = [
  ["taskbar", "taskbar", "The bar"],
  ["file-manager", "fileManager", "Rust Explorer"],
  ["search", "search", "Rust Search"],
  ["task-manager", "taskManager", "Task Manager"],
  ["disk-cleanup", "diskCleanup", "Disk & cleanup"],
  ["wintools", "wintools", "WinTools & Settings"],
  ["mods", "mods", "Mods"],
];

const cards = [
  {
    file: "default",
    html: card({
      title: "Your Windows, minus the bloat.",
      subtitle:
        "Taskbar, File Explorer, search, Task Manager and disk cleaner rebuilt in Rust. Native Win32. One installer.",
      meta: "Windows 10 / 11 · x64",
    }),
  },
  {
    file: "features",
    html: card({
      title: "Every part of the shell, considered.",
      subtitle: "Seven native components. One installer. Pick only what you want to replace.",
      meta: "Features",
    }),
  },
  ...featureMeta.map(([slug, key, name]) => ({
    file: `feature-${slug}`,
    html: card({
      title: name,
      subtitle: messages.pages.features[key].tagline,
      meta: messages.pages.features[key].plugin,
      theme: "night",
    }),
  })),
  {
    file: "performance",
    html: card({
      title: "Fast where it counts.",
      subtitle:
        "45 ms file search. 60 ms folder windows. 46 MB shell memory. The caveats travel with the numbers.",
      meta: "Benchmarks",
      theme: "night",
    }),
  },
  {
    file: "download",
    html: card({
      title: "One installer. Everything inside.",
      subtitle:
        "Download WinRust for Windows 10 and 11. Check the SHA-256 before you run it, or try it for 15 minutes first.",
      meta: "Download",
      theme: "rust",
    }),
  },
  {
    file: "changelog",
    html: card({
      title: "Every release, straight from GitHub.",
      subtitle: "New features, fixes and honest warnings, pulled live from GitHub Releases.",
      meta: "Changelog",
    }),
  },
  {
    file: "contributors",
    html: card({
      title: "Built by a lot of hands.",
      subtitle: "Maintainers, contributors, translators, testers and mod authors behind WinRust.",
      meta: "Contributors",
      theme: "night",
    }),
  },
];

const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
for (const item of cards) {
  const htmlPath = path.join(tmpDir, `${item.file}.html`);
  writeFileSync(htmlPath, item.html);
  // The logo SVG uses prefers-color-scheme to pick black or white Rust ink.
  const darkCard = /background: (#15110f|#b7410e)/.test(item.html);
  await page.emulateMedia({ colorScheme: darkCard ? "dark" : "light" });
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(outDir, `${item.file}.png`) });
  console.log("og", item.file);
}
await browser.close();
