import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  label?: string;
  tone?: "ink" | "paper";
  className?: string;
  compact?: boolean;
};

/** The mark is the existing assets/logo.svg from Lemxy/WinRust, used unchanged. */
export function Logo({
  href = "/",
  label = "WinRust home",
  tone = "ink",
  className,
  compact,
}: LogoProps) {
  return (
    <Link
      aria-label={label}
      className={cn("group inline-flex shrink-0 items-center gap-2.5", className)}
      href={href}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        className="size-9 rounded-xs outline outline-1 -outline-offset-1 outline-black/10"
        height={36}
        src="/brand/winrust-logo.svg"
        width={36}
      />
      {!compact && (
        <span
          className={cn(
            "font-display text-[1.42rem] leading-none font-extrabold tracking-[-0.045em] [font-stretch:112%]",
            tone === "paper" ? "text-paper" : "text-ink",
          )}
        >
          WinRust
        </span>
      )}
    </Link>
  );
}
