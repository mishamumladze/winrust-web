export const primaryNav = [
  { href: "/features", key: "features" },
  { href: "/performance", key: "performance" },
  { href: "/changelog", key: "changelog" },
  { href: "/contributors", key: "contributors" },
] as const;

export type PrimaryNavKey = (typeof primaryNav)[number]["key"];

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
