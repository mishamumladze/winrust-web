import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");
const errors = [];

const required = [
  "index.html",
  "404.html",
  "styles.css",
  "favicon.svg",
  "og.png",
  "robots.txt",
  "sitemap.xml",
  "_headers",
  "fonts/instrument-serif-latin-400-normal.woff2",
  "fonts/instrument-serif-latin-400-italic.woff2",
  "fonts/ibm-plex-mono-latin-400-normal.woff2",
  "fonts/ibm-plex-mono-latin-500-normal.woff2",
];
for (const file of required) {
  if (!existsSync(path.join(site, file))) errors.push(`missing site/${file}`);
}

const htmlFiles = readdirSync(site).filter((f) => f.endsWith(".html"));
const forbidden = [/WinRust/, /Lemxy/, /\/screenshots\//, /\/brand\/winrust-logo/];
for (const file of htmlFiles) {
  const html = readFileSync(path.join(site, file), "utf8");
  for (const pattern of forbidden) {
    if (pattern.test(html)) errors.push(`site/${file} still matches ${pattern}`);
  }
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
    const target = match[1] === "/" ? "/index.html" : match[1];
    if (!existsSync(path.join(site, target))) errors.push(`site/${file} links to missing ${match[1]}`);
  }
  if (!html.includes('lang="en"')) errors.push(`site/${file} is missing lang="en"`);
  if (!html.includes('name="viewport"')) errors.push(`site/${file} is missing a viewport meta tag`);
  if (file === "index.html") {
    if (!html.includes("<h1")) errors.push("site/index.html is missing an h1");
    if (!html.includes('rel="canonical"')) errors.push("site/index.html is missing a canonical link");
    if (!html.includes("og.png")) errors.push("site/index.html is missing og:image");
  }
}

const css = readFileSync(path.join(site, "styles.css"), "utf8");
for (const match of css.matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) {
  if (!existsSync(path.join(site, match[1]))) errors.push(`styles.css references missing ${match[1]}`);
}
if (!css.includes("prefers-reduced-motion")) errors.push("styles.css is missing reduced-motion handling");
if (!css.includes("prefers-color-scheme: dark")) errors.push("styles.css is missing dark-mode handling");

if (errors.length) {
  console.error("Site check failed:");
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}
console.log(`Site check passed: ${htmlFiles.length} HTML pages, ${required.length} required assets in site/.`);
