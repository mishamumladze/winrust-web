/**
 * Benchmark figures from the WinRust README ("Benchmark" and "Background load").
 * They are one-off measurements on one machine; caveats live beside them on the performance page.
 */
export type BenchmarkRow = {
  id: string;
  windows: string;
  winrust: string;
  /** Numeric ratio or percentage shown as-is, e.g. "185×". Omit when specialKey is used. */
  difference?: string;
  specialKey?: "onPar" | "equal";
  /** Comparable values for the relative bars. Both values use the same unit. */
  raw?: { windows: number; winrust: number };
  highlight?: boolean;
};

export const benchmarkRows: BenchmarkRow[] = [
  {
    id: "file-search-dir",
    windows: "8,340 ms",
    winrust: "45 ms",
    difference: "185×",
    raw: { windows: 8340, winrust: 45 },
    highlight: true,
  },
  {
    id: "file-search-powershell",
    windows: "16,200–28,600 ms",
    winrust: "45 ms",
    difference: "360–636×",
    raw: { windows: 28600, winrust: 45 },
  },
  {
    id: "folder-open",
    windows: "420 ms",
    winrust: "60 ms",
    difference: "7×",
    raw: { windows: 420, winrust: 60 },
    highlight: true,
  },
  {
    id: "shell-memory",
    windows: "366 MB",
    winrust: "46 MB",
    difference: "8×",
    raw: { windows: 366, winrust: 46 },
    highlight: true,
  },
  {
    id: "shell-memory-index",
    windows: "366 MB",
    winrust: "99 MB",
    difference: "3.7×",
    raw: { windows: 366, winrust: 99 },
  },
  {
    id: "explorer-size",
    windows: "3,280 KB",
    winrust: "1,284 KB",
    difference: "2.6×",
    raw: { windows: 3280, winrust: 1284 },
  },
  {
    id: "taskmgr-size",
    windows: "5,791 KB",
    winrust: "1,186 KB",
    difference: "4.9×",
    raw: { windows: 5791, winrust: 1186 },
  },
  {
    id: "idle-cpu",
    windows: "0.00–0.10%",
    winrust: "0.05–0.10%",
    specialKey: "onPar",
  },
  {
    id: "copy-small",
    windows: "16.3 s",
    winrust: "2.3 s",
    difference: "7×",
    raw: { windows: 16.3, winrust: 2.3 },
  },
  {
    id: "copy-large",
    windows: "0.58 s",
    winrust: "0.60 s",
    specialKey: "equal",
    raw: { windows: 0.58, winrust: 0.6 },
  },
  {
    id: "zip-pack",
    windows: "48.4 s",
    winrust: "0.75 s",
    difference: "64×",
    raw: { windows: 48.4, winrust: 0.75 },
    highlight: true,
  },
];

export const highlightBenchmarkIds = [
  "file-search-dir",
  "folder-open",
  "shell-memory",
  "zip-pack",
] as const;

export function getBenchmark(id: string) {
  return benchmarkRows.find((row) => row.id === id);
}

export type BackgroundRow = {
  id: string;
  cpuBefore: string;
  cpuAfter: string;
  memoryBefore: string;
  memoryAfter: string;
  handlesBefore: string;
  handlesAfter: string;
};

export const backgroundRows: BackgroundRow[] = [
  {
    id: "topbar",
    cpuBefore: "6.3 ms/s (0.63%)",
    cpuAfter: "0.5 ms/s (0.05%)",
    memoryBefore: "9.2 MB",
    memoryAfter: "7.7 MB",
    handlesBefore: "459",
    handlesAfter: "426",
  },
  {
    id: "launcher",
    cpuBefore: "6.3 ms/s (0.63%)",
    cpuAfter: "0",
    memoryBefore: "12.7 MB",
    memoryAfter: "1.4 MB",
    handlesBefore: "800",
    handlesAfter: "110",
  },
  {
    id: "shell",
    cpuBefore: "2.1 ms/s (0.21%)",
    cpuAfter: "0",
    memoryBefore: "1.2 MB",
    memoryAfter: "1.3 MB",
    handlesBefore: "95",
    handlesAfter: "102",
  },
  {
    id: "index",
    cpuBefore: "0",
    cpuAfter: "0.26 ms/s",
    memoryBefore: "59.6 MB",
    memoryAfter: "56.7 MB",
    handlesBefore: "70",
    handlesAfter: "70",
  },
];
