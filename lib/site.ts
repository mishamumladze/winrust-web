export const site = {
  name: "WinRust",
  url: "https://winrust.dev",
  title: "WinRust — Your Windows, minus the bloat",
  description:
    "The taskbar, File Explorer, search, Task Manager and disk cleaner rebuilt in Rust. Native Win32, small, fast and reversible. One installer for Windows 10 and 11.",
  locale: "en_US",
  github: {
    owner: "Lemxy",
    repo: "WinRust",
    url: "https://github.com/Lemxy/WinRust",
    releasesUrl: "https://github.com/Lemxy/WinRust/releases",
    latestReleaseUrl: "https://github.com/Lemxy/WinRust/releases/latest",
    issuesUrl: "https://github.com/Lemxy/WinRust/issues",
    newIssueUrl: "https://github.com/Lemxy/WinRust/issues/new",
    contributingUrl: "https://github.com/Lemxy/WinRust/blob/main/CONTRIBUTING.md",
    contributorsUrl: "https://github.com/Lemxy/WinRust/blob/main/CONTRIBUTORS.md",
    modsGuideUrl: "https://github.com/Lemxy/WinRust/blob/main/mods/README.md",
    workflowUrl: "https://github.com/Lemxy/WinRust/actions/workflows/build.yml",
    branch: "main",
  },
  discordUrl: "https://discord.gg/5H4r7kBsxP",
  license: "MIT OR Apache-2.0",
  defaultOgImage: "/og/default.png",
} as const;

export function githubFileUrl(path: string) {
  return `${site.github.url}/blob/${site.github.branch}/${path}`;
}
