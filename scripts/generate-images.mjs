import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

// Source screenshots come from the WinRust repository (docs/screenshots).
// Keep the originals in public/screenshots and write responsive variants beside them.
const screenshots = [
  { name: "taskbar", widths: [640, 1000, 1400, 1680] },
  { name: "explorer", widths: [480, 800, 1058] },
  { name: "search", widths: [400, 680] },
  { name: "task-manager", widths: [640, 1000, 1402] },
  { name: "settings", widths: [480, 800, 1100] },
  { name: "notepad", widths: [400, 640, 860] },
];

const outputDir = path.join("public", "screenshots");
await mkdir(outputDir, { recursive: true });

for (const { name, widths } of screenshots) {
  const source = path.join(outputDir, `${name}.webp`);

  for (const width of widths) {
    const pipeline = sharp(source).resize({ width, withoutEnlargement: true });

    await pipeline
      .clone()
      .avif({ quality: 52, effort: 5 })
      .toFile(path.join(outputDir, `${name}-${width}.avif`));

    await pipeline
      .clone()
      .webp({ quality: 80, effort: 5 })
      .toFile(path.join(outputDir, `${name}-${width}.webp`));
  }
}

console.log("Responsive screenshot variants generated.");
