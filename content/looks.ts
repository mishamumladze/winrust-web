/**
 * WinRust's looks and their base palettes.
 * Values come from common/src/style.rs in Lemxy/WinRust (`PALS`), not from the website theme.
 */
export type Look = {
  id: string;
  /** Key under pages.home.looks.items in messages/en.json */
  messageKey: string;
  name: string;
  background: string;
  line: string;
  accent: string;
  text: string;
  beta?: boolean;
};

export const looks: Look[] = [
  {
    id: "normal",
    messageKey: "normal",
    name: "Normal",
    background: "#161618",
    line: "#2E2E32",
    accent: "#0A84FF",
    text: "#F5F5F7",
  },
  {
    id: "terminal",
    messageKey: "terminal",
    name: "Terminal",
    background: "#080B09",
    line: "#1E3023",
    accent: "#4ADE80",
    text: "#CCE8D4",
  },
  {
    id: "dock",
    messageKey: "dock",
    name: "Floating dock",
    background: "#111219",
    line: "#282A38",
    accent: "#7C86FF",
    text: "#F0F1F6",
  },
  {
    id: "tiling",
    messageKey: "tiling",
    name: "Tiling",
    background: "#101114",
    line: "#26282E",
    accent: "#F5B652",
    text: "#E0E2E7",
  },
  {
    id: "white-road",
    messageKey: "whiteRoad",
    name: "White road",
    background: "#F7F5F0",
    line: "#E2DCCF",
    accent: "#B08634",
    text: "#1C1A16",
  },
  {
    id: "ruby",
    messageKey: "ruby",
    name: "Ruby",
    background: "#1A070D",
    line: "#481624",
    accent: "#E83454",
    text: "#FCEEF1",
  },
  {
    id: "win98",
    messageKey: "win98",
    name: "Windows 98",
    background: "#C0C0C0",
    line: "#808080",
    accent: "#000080",
    text: "#000000",
    beta: true,
  },
  {
    id: "win7",
    messageKey: "win7",
    name: "Windows 7",
    background: "#1F3A60",
    line: "#486C9A",
    accent: "#78BEFF",
    text: "#FFFFFF",
    beta: true,
  },
  {
    id: "oxid",
    messageKey: "oxid",
    name: "Oxid",
    background: "#1E1E20",
    line: "#3E3E42",
    accent: "#0A84FF",
    text: "#F2F2F7",
    beta: true,
  },
];
