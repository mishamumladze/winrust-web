// Note: these patterns avoid \b next to Cyrillic. Without the /u flag, \b only knows ASCII word characters.
const RUSSIAN_SECTION_AFTER_RULE = /\n\s*---\s*\n+(?=[ \t]*##\s+Русский(?=\s|$))/;
const LEADING_ENGLISH_SWITCHER = /^\*\*English\*\*\s*·[^\n]*\n+/;
const ENGLISH_HEADING = /^##\s+English\s*$/m;
const RUSSIAN_HEADING = /^##\s+Русский(?=\s|$)/m;

/**
 * Release bodies on Lemxy/WinRust are often bilingual: English first, then a horizontal
 * rule and "## Русский". The site is English-only, so keep the English half.
 * Releases written in a single language pass through unchanged.
 */
export function extractEnglishReleaseNotes(body: string | null | undefined): string {
  const text = (body ?? "").replace(/\r\n/g, "\n").trim();
  if (!text) return "";

  let english = text;

  if (RUSSIAN_SECTION_AFTER_RULE.test(english)) {
    english = english.split(RUSSIAN_SECTION_AFTER_RULE)[0];
  }

  if (ENGLISH_HEADING.test(english)) {
    english = english.slice(english.search(ENGLISH_HEADING)).replace(/^##\s+English\s*\n?/, "");
  }

  english = english.replace(LEADING_ENGLISH_SWITCHER, "");

  // A Russian heading without the usual rule (or leftover from a partial edit).
  const russianHeading = english.search(RUSSIAN_HEADING);
  if (russianHeading > 0) {
    english = english.slice(0, russianHeading);
  }

  english = english.replace(/\n[ \t]*---[ \t]*\n?$/, "");

  return english.trim();
}

/** Strip the inline markdown that gets in the way of a one-line archive preview. */
export function markdownToPlainText(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_~]+/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * The release archive needs one readable line per version. Use the first paragraph
 * or bullet in the English notes, without inventing a summary of our own.
 */
export function summarizeRelease(body: string | null | undefined, maxLength = 180): string {
  const english = extractEnglishReleaseNotes(body);
  if (!english) return "";

  const candidates = english.split("\n").map((line) => line.trim());
  let summary = "";

  for (const line of candidates) {
    if (!line) continue;
    if (/^#{1,6}\s/.test(line)) continue;
    if (/^[-*_]{3,}$/.test(line)) continue;
    if (/^\|/.test(line)) continue;
    if (/^!\[/.test(line)) continue;
    if (/^<details/i.test(line)) continue;

    summary = markdownToPlainText(line.replace(/^[-*+]\s+/, "").replace(/^\d+\.\s+/, ""));
    if (summary) break;
  }

  if (summary.length <= maxLength) return summary;

  const clipped = summary.slice(0, maxLength - 1);
  const lastSpace = clipped.lastIndexOf(" ");
  return `${clipped.slice(0, lastSpace > maxLength * 0.6 ? lastSpace : clipped.length).trimEnd()}…`;
}
