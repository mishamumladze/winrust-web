import { SiCloudflare, SiDiscord, SiGithub, SiRust } from "@icons-pack/react-simple-icons";

const brands = {
  github: SiGithub,
  discord: SiDiscord,
  rust: SiRust,
  cloudflare: SiCloudflare,
} as const;

export type BrandName = keyof typeof brands;

export function BrandIcon({
  name,
  size = 20,
  className,
}: {
  name: BrandName;
  size?: number;
  className?: string;
}) {
  const Glyph = brands[name];
  return <Glyph aria-hidden="true" className={className} size={size} />;
}
