import { describe, expect, it } from "vitest";
import { parseManifest } from "../lib/manifest";

const HASH = "dadd94058e1aac81637b295ee0c5946b2c378df50b4203563f55595b71cc651e";

describe("parseManifest", () => {
  it("reads version and installer hash from manifest.txt", () => {
    const manifest = parseManifest(`winrust-manifest 1\nversion v0.8.5\n${HASH} WinRust.exe\n`);
    expect(manifest).toEqual({ version: "v0.8.5", sha256: HASH, fileName: "WinRust.exe" });
  });

  it("lowercases the hash and works without a version line", () => {
    const manifest = parseManifest(`winrust-manifest 1\n${HASH.toUpperCase()} WinRust.exe`);
    expect(manifest?.sha256).toBe(HASH);
    expect(manifest?.version).toBeNull();
  });

  it("rejects manifests without a valid WinRust.exe hash", () => {
    expect(parseManifest("winrust-manifest 1\nversion v0.8.5\nnot-a-hash WinRust.exe")).toBeNull();
    expect(parseManifest(`${HASH} other.exe`)).toBeNull();
    expect(parseManifest("")).toBeNull();
  });
});
