import type { ScreenshotName } from "./screenshots";

export const featureSlugs = [
  "taskbar",
  "file-manager",
  "search",
  "task-manager",
  "disk-cleanup",
  "wintools",
  "mods",
] as const;

export type FeatureSlug = (typeof featureSlugs)[number];

export type FeatureIcon =
  "panelTop" | "folder" | "search" | "activity" | "hardDrive" | "wrench" | "blocks";

export type Feature = {
  slug: FeatureSlug;
  /** Key under pages.features in messages/en.json */
  messageKey: string;
  plugin: string;
  icon: FeatureIcon;
  accent: "rust" | "cobalt" | "ink";
  screenshot?: ScreenshotName;
  extraScreenshot?: ScreenshotName;
  sourcePath: string;
  optional?: boolean;
};

export const features: Feature[] = [
  {
    slug: "taskbar",
    messageKey: "taskbar",
    plugin: "topbar + ReShell",
    icon: "panelTop",
    accent: "rust",
    screenshot: "taskbar",
    sourcePath: "plugins/topbar",
  },
  {
    slug: "file-manager",
    messageKey: "fileManager",
    plugin: "rust-explorer",
    icon: "folder",
    accent: "cobalt",
    screenshot: "explorer",
    sourcePath: "plugins/rust-explorer",
  },
  {
    slug: "search",
    messageKey: "search",
    plugin: "rust-search",
    icon: "search",
    accent: "rust",
    screenshot: "search",
    sourcePath: "plugins/rust-search",
  },
  {
    slug: "task-manager",
    messageKey: "taskManager",
    plugin: "rtaskmgr-win32",
    icon: "activity",
    accent: "cobalt",
    screenshot: "taskManager",
    sourcePath: "plugins/rtaskmgr-win32",
  },
  {
    slug: "disk-cleanup",
    messageKey: "diskCleanup",
    plugin: "WinRust Disk + rs-du",
    icon: "hardDrive",
    accent: "ink",
    sourcePath: "plugins/rs-du",
  },
  {
    slug: "wintools",
    messageKey: "wintools",
    plugin: "wintools + rust-settings",
    icon: "wrench",
    accent: "rust",
    screenshot: "settings",
    extraScreenshot: "notepad",
    optional: true,
    sourcePath: "plugins/wintools",
  },
  {
    slug: "mods",
    messageKey: "mods",
    plugin: "rust-search mod store + Rhai",
    icon: "blocks",
    accent: "cobalt",
    sourcePath: "mods/README.md",
  },
];

export function getFeature(slug: string) {
  return features.find((feature) => feature.slug === slug);
}

export function getAdjacentFeatures(slug: FeatureSlug) {
  const index = features.findIndex((feature) => feature.slug === slug);
  return {
    previous: index > 0 ? features[index - 1] : null,
    next: index < features.length - 1 ? features[index + 1] : null,
  };
}

/** The Battery guard example from mods/README.md. */
export const modExample = `// name: Battery guard
// author: your-github-name
// description: warns when the battery runs low, shows it on the bar
// permissions: system

every 1.min {
    if battery() < 15 { say(\`Battery \${battery()}%\`) }
}

widget "Battery" 30.sec { \`Battery \${battery()}%\` }

hotkey "Win+Shift+B" {
    say(\`Battery \${battery()}%, CPU \${cpu()}%, memory \${ram()}%\`)
}`;
