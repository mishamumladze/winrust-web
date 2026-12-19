import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  Clock3,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Filter,
  FolderOpen,
  Gauge,
  GitFork,
  HardDrive,
  History,
  Info,
  Layers,
  Menu,
  Monitor,
  Moon,
  PackageOpen,
  PanelTop,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Sun,
  Terminal,
  Trash2,
  TriangleAlert,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

const icons = {
  activity: Activity,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  arrowLeft: ChevronLeft,
  blocks: Blocks,
  check: Check,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  clock: Clock3,
  code: Code2,
  copy: Copy,
  download: Download,
  external: ExternalLink,
  fileText: FileText,
  filter: Filter,
  folder: FolderOpen,
  gauge: Gauge,
  gitFork: GitFork,
  hardDrive: HardDrive,
  history: History,
  info: Info,
  layers: Layers,
  menu: Menu,
  monitor: Monitor,
  moon: Moon,
  packageOpen: PackageOpen,
  panelTop: PanelTop,
  rotateCcw: RotateCcw,
  search: Search,
  shieldAlert: ShieldAlert,
  shieldCheck: ShieldCheck,
  star: Star,
  sun: Sun,
  terminal: Terminal,
  trash: Trash2,
  triangleAlert: TriangleAlert,
  users: Users,
  wrench: Wrench,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
};

export function Icon({ name, size = 20, strokeWidth = 1.75, className }: IconProps) {
  const Glyph = icons[name];
  return (
    <Glyph
      aria-hidden="true"
      className={className}
      size={size}
      strokeWidth={strokeWidth}
      absoluteStrokeWidth={false}
    />
  );
}
