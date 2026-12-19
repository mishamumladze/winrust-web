export const screenshots = {
  taskbar: {
    file: "taskbar",
    width: 1680,
    height: 1050,
    widths: [640, 1000, 1400, 1680],
    fallbackWidth: 1400,
  },
  explorer: {
    file: "explorer",
    width: 1058,
    height: 716,
    widths: [480, 800, 1058],
    fallbackWidth: 1058,
  },
  search: {
    file: "search",
    width: 680,
    height: 470,
    widths: [400, 680],
    fallbackWidth: 680,
  },
  taskManager: {
    file: "task-manager",
    width: 1402,
    height: 866,
    widths: [640, 1000, 1402],
    fallbackWidth: 1000,
  },
  settings: {
    file: "settings",
    width: 1100,
    height: 609,
    widths: [480, 800, 1100],
    fallbackWidth: 800,
  },
  notepad: {
    file: "notepad",
    width: 860,
    height: 600,
    widths: [400, 640, 860],
    fallbackWidth: 640,
  },
} as const;

export type ScreenshotName = keyof typeof screenshots;
