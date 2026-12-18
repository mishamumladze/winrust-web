"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { isActivePath, primaryNav } from "@/lib/nav";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  variant?: "desktop" | "sheet";
  onNavigate?: () => void;
};

export function NavLinks({ variant = "desktop", onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const t = useTranslations("components.navbar");

  if (variant === "sheet") {
    return (
      <ul className="flex flex-col">
        {primaryNav.map((item) => {
          const active = isActivePath(pathname, item.href);
          return (
            <li className="border-b border-night-line" key={item.href}>
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between py-4 font-display text-[2rem] leading-none font-extrabold tracking-[-0.03em] [font-stretch:105%] transition-colors",
                  active ? "text-cobalt-bright" : "text-paper hover:text-cobalt-bright",
                )}
                href={item.href}
                onClick={onNavigate}
              >
                {t(item.key)}
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-mono text-[0.65rem] font-medium tracking-[0.08em]",
                    active ? "text-cobalt-bright" : "text-paper/35",
                  )}
                >
                  {active ? "●" : "→"}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="flex items-center gap-7">
      {primaryNav.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative inline-flex py-2 text-[0.9375rem] font-medium tracking-[-0.005em] transition-colors duration-150",
                active ? "text-ink" : "text-ink-soft hover:text-rust",
              )}
              href={item.href}
            >
              {t(item.key)}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute right-0 -bottom-[1.15rem] left-0 h-[2px] origin-left bg-rust transition-transform duration-300 ease-[var(--ease-out-expo)]",
                  active ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
