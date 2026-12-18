import { describe, expect, it } from "vitest";
import {
  extractEnglishReleaseNotes,
  markdownToPlainText,
  summarizeRelease,
} from "../lib/release-notes";

describe("extractEnglishReleaseNotes", () => {
  it("keeps only the English half when a Russian section follows a rule", () => {
    const body = [
      "**English** · [Русский](#русский)",
      "",
      "## New",
      "- **Win+V** clipboard panel",
      "",
      "---",
      "",
      "## Русский",
      "",
      "## Новое",
      "- Панель буфера обмена",
    ].join("\n");

    const english = extractEnglishReleaseNotes(body);
    expect(english).toContain("## New");
    expect(english).toContain("Win+V");
    expect(english).not.toContain("Русский");
    expect(english).not.toContain("Панель");
    expect(english).not.toMatch(/\*\*English\*\*/);
  });

  it("handles the older '## English' heading", () => {
    const body =
      "## English\n\nA small patch.\n\n### New\n- One fix\n\n---\n\n## Русский\n\nНебольшое обновление.";
    const english = extractEnglishReleaseNotes(body);
    expect(english.startsWith("A small patch.")).toBe(true);
    expect(english).toContain("- One fix");
    expect(english).not.toContain("Русский");
  });

  it("passes single-language release notes through unchanged", () => {
    const body = "## Fixes\n\n- Bar settings react again\n- Paste asks first";
    expect(extractEnglishReleaseNotes(body)).toBe(body);
  });

  it("normalises CRLF input", () => {
    const body =
      "**English** · [Русский](#русский)\r\n\r\n## New\r\n- Thing\r\n\r\n---\r\n\r\n## Русский\r\n\r\n- Вещь";
    expect(extractEnglishReleaseNotes(body)).toBe("## New\r\n- Thing".replace(/\r\n/g, "\n"));
  });

  it("returns an empty string for missing bodies", () => {
    expect(extractEnglishReleaseNotes(null)).toBe("");
    expect(extractEnglishReleaseNotes(undefined)).toBe("");
    expect(extractEnglishReleaseNotes("   ")).toBe("");
  });
});

describe("summarizeRelease", () => {
  it("uses the first bullet under the first heading", () => {
    const body =
      "**English** · [Русский](#русский)\n\n## New\n- **Win+V** clipboard panel with images (#661)\n- Second item\n\n---\n\n## Русский";
    expect(summarizeRelease(body)).toBe("Win+V clipboard panel with images (#661)");
  });

  it("uses the first paragraph when there is no list", () => {
    const body =
      "**English** · [Русский](#русский)\n\n## WinTools — new plugin\n\nA new optional plugin with eight replacements.\n\nMore text.";
    expect(summarizeRelease(body)).toBe("A new optional plugin with eight replacements.");
  });

  it("clips long summaries at a word boundary", () => {
    const body =
      "A very long release paragraph that keeps going and going until it has to be cut cleanly at a word boundary.";
    const summary = summarizeRelease(body, 50);
    expect(summary.length).toBeLessThanOrEqual(50);
    expect(summary.endsWith("…")).toBe(true);
    expect(summary).not.toContain("  ");
  });

  it("returns an empty summary when there is no prose", () => {
    expect(summarizeRelease("## New\n\n---")).toBe("");
  });
});

describe("markdownToPlainText", () => {
  it("removes inline markdown while keeping link text and code", () => {
    expect(markdownToPlainText("**Bold** and [a link](https://example.com) with `code`")).toBe(
      "Bold and a link with code",
    );
  });
});
