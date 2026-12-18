export type ReleaseManifest = {
  version: string | null;
  sha256: string;
  fileName: string;
};

/**
 * Parse manifest.txt from a WinRust release:
 *   winrust-manifest 1
 *   version v0.8.5
 *   <64 hex chars> WinRust.exe
 */
export function parseManifest(text: string): ReleaseManifest | null {
  const hash = /^([a-f0-9]{64})\s+WinRust\.exe\s*$/im.exec(text);
  if (!hash) return null;

  const version = /^version\s+(\S+)\s*$/m.exec(text)?.[1] ?? null;
  return { version, sha256: hash[1].toLowerCase(), fileName: "WinRust.exe" };
}
