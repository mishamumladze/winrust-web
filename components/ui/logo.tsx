"use client";

import { useId } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  label?: string;
  tone?: "ink" | "paper";
  className?: string;
  compact?: boolean;
};

const COG_ROTATIONS = [
  11.25, 22.5, 33.75, 45, 56.25, 67.5, 78.75, 90, 101.25, 112.5, 123.75, 135, 146.25, 157.5,
  168.75, 180, 191.25, 202.5, 213.75, 225, 236.25, 247.5, 258.75, 270, 281.25, 292.5, 303.75,
  315, 326.25, 337.5, 348.75,
];
const MOUNT_ROTATIONS = [72, 144, 216, 288];

/**
 * The WinRust mark from assets/logo.svg. Inlined so the Rust ink follows the site's
 * text colour in both light and dark themes instead of relying on the OS colour scheme.
 */
export function Logo({
  href = "/",
  label = "WinRust home",
  tone = "ink",
  className,
  compact,
}: LogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `wr-right-${uid}`;
  const maskId = `wr-holes-${uid}`;
  const cogId = `wr-cog-${uid}`;
  const mountId = `wr-mount-${uid}`;
  const holeId = `wr-hole-${uid}`;

  return (
    <Link
      aria-label={label}
      className={cn("group inline-flex shrink-0 items-center gap-2.5", className)}
      href={href}
    >
      <svg
        aria-hidden="true"
        className="size-9 shrink-0"
        focusable="false"
        viewBox="0 0 106 106"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id={clipId}>
            <rect height="120" width="59" x="1" y="-60" />
          </clipPath>
        </defs>

        {/* Windows 11: left half (two left squares) */}
        <rect fill="#0078D4" height="48" width="48" x="3" y="3" />
        <rect fill="#0078D4" height="48" width="48" x="3" y="55" />

        {/* Rust artwork: right half only, ink follows the current text colour */}
        <g clipPath={`url(#${clipId})`} transform="translate(53 53)">
          <path
            d="M -9,-15 H 4 C 12,-15 12,-7 4,-7 H -9 Z M -40,22 H 0 V 11 H -9 V 3 H 1 C 12,3 6,22 15,22 H 40 V 3 H 34 V 5 C 34,13 25,12 24,7 C 23,2 19,-2 18,-2 C 33,-10 24,-26 12,-26 H -35 V -15 H -25 V 11 H -40 Z"
            fill="currentColor"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1"
            transform="translate(0.5 0.5)"
          />
          <g mask={`url(#${maskId})`}>
            <circle fill="none" r="43" stroke="currentColor" strokeWidth="9" />
            <g>
              <polygon
                fill="currentColor"
                id={cogId}
                points="46,3 51,0 46,-3"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="4"
              />
              {COG_ROTATIONS.map((angle) => (
                <use href={`#${cogId}`} key={angle} transform={`rotate(${angle})`} />
              ))}
            </g>
            <g>
              <polygon
                fill="currentColor"
                id={mountId}
                points="-7,-42 0,-35 7,-42"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="6"
              />
              {MOUNT_ROTATIONS.map((angle) => (
                <use href={`#${mountId}`} key={angle} transform={`rotate(${angle})`} />
              ))}
            </g>
          </g>
          <mask id={maskId}>
            <rect fill="white" height="120" width="120" x="-60" y="-60" />
            <circle cy="-40" fill="black" id={holeId} r="3" />
            {MOUNT_ROTATIONS.map((angle) => (
              <use href={`#${holeId}`} key={angle} transform={`rotate(${angle})`} />
            ))}
          </mask>
        </g>
      </svg>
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
