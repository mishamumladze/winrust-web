export const screenshots = {
  taskbar: {
    file: "taskbar",
    width: 2000,
    height: 530,
    widths: [640, 1000, 1400, 2000],
    fallbackWidth: 1400,
  },
  explorer: {
    file: "explorer",
    width: 1157,
    height: 765,
    widths: [480, 800, 1157],
    fallbackWidth: 1157,
  },
  run: {
    file: "run",
    width: 795,
    height: 549,
    widths: [400, 795],
    fallbackWidth: 795,
  },
  taskManager: {
    file: "task-manager",
    width: 2000,
    height: 1247,
    widths: [640, 1000, 1500, 2000],
    fallbackWidth: 1500,
  },
} as const;

export type ScreenshotName = keyof typeof screenshots;
