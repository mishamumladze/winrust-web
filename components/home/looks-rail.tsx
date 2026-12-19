"use client";

import { useState } from "react";
import { Tabs } from "radix-ui";
import { useTranslations } from "next-intl";
import { looks } from "@/content/looks";
import { cn } from "@/lib/utils";

function Swatch({
  label,
  color,
  hex,
  textColor,
}: {
  label: string;
  color: string;
  hex: string;
  textColor?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center border text-[0.8rem] font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.22)]"
        style={{
          backgroundColor: color,
          color: textColor ?? "transparent",
          borderColor: "rgba(128,128,128,0.25)",
        }}
      >
        {textColor ? "Aa" : ""}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[0.6rem] tracking-[0.08em] uppercase opacity-60">
          {label}
        </span>
        <span className="block font-mono text-[0.72rem] tracking-[0.02em]">{hex}</span>
      </span>
    </div>
  );
}

export function LooksRail() {
  const tHome = useTranslations("pages.home.looks");
  const tRail = useTranslations("components.looksRail");
  const [activeId, setActiveId] = useState(looks[0].id); // Normal is the look shown in the screenshots

  return (
    <div className="mt-12">
      <Tabs.Root
        activationMode="manual"
        className="grid gap-8 lg:grid-cols-12 lg:gap-12"
        onValueChange={setActiveId}
        value={activeId}
      >
        <Tabs.List
          aria-label={tRail("label")}
          className="grid h-fit grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-2"
        >
          {looks.map((look) => (
            <Tabs.Trigger
              className="group flex min-h-[3.5rem] items-center justify-between gap-2 rounded-xs border border-line bg-paper px-3.5 py-2.5 text-left text-[0.9rem] font-semibold text-ink transition-[background-color,border-color,color] duration-200 hover:border-line-strong data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-paper"
              key={look.id}
              value={look.id}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span aria-hidden="true" className="flex shrink-0 -space-x-1">
                  <span
                    className="size-3.5 rounded-full ring-1 ring-black/15"
                    style={{ backgroundColor: look.background }}
                  />
                  <span
                    className="size-3.5 rounded-full ring-1 ring-black/15"
                    style={{ backgroundColor: look.accent }}
                  />
                </span>
                <span className="truncate">{look.name}</span>
              </span>
              {look.beta && (
                <span className="font-mono text-[0.58rem] tracking-[0.08em] text-muted uppercase group-data-[state=active]:text-paper/60">
                  {tRail("beta")}
                </span>
              )}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <div className="lg:col-span-7">
          {looks.map((look) => (
            <Tabs.Content
              className="look-panel rounded-xs border shadow-[0_14px_40px_rgba(22,16,12,0.14)] data-[state=inactive]:hidden"
              forceMount
              key={look.id}
              style={{ borderColor: look.line }}
              value={look.id}
            >
              <div
                className="look-panel-inner flex min-h-[25rem] flex-col justify-between p-6 sm:p-8"
                style={{ backgroundColor: look.background, color: look.text }}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[clamp(2.2rem,4vw,3.1rem)] leading-none font-extrabold tracking-[-0.035em] [font-stretch:112%]">
                      {look.name}
                    </h3>
                    {look.beta && (
                      <span
                        className="shrink-0 border px-2 py-1 font-mono text-[0.6rem] tracking-[0.1em] uppercase opacity-70"
                        style={{ borderColor: look.line }}
                      >
                        {tRail("beta")}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 max-w-[48ch] text-[1.02rem] leading-relaxed opacity-80">
                    {tHome(`items.${look.messageKey}.description`)}
                  </p>
                </div>

                <div className="mt-10">
                  <div
                    className="grid gap-5 border-t pt-5 sm:grid-cols-3 sm:gap-4"
                    style={{ borderColor: look.line }}
                  >
                    <Swatch
                      color={look.background}
                      hex={look.background}
                      label={tRail("swatchBg")}
                    />
                    <Swatch color={look.accent} hex={look.accent} label={tRail("swatchAccent")} />
                    <Swatch
                      color={look.background}
                      hex={look.text}
                      label={tRail("swatchText")}
                      textColor={look.text}
                    />
                  </div>
                  <p className="mt-5 font-mono text-[0.64rem] leading-relaxed tracking-[0.06em] uppercase opacity-55">
                    {tRail("applies")}
                  </p>
                </div>
              </div>
            </Tabs.Content>
          ))}
        </div>
      </Tabs.Root>

      <p className={cn("mt-5 max-w-[62ch] text-[0.82rem] leading-relaxed text-muted")}>
        {tHome("sourceNote")}
      </p>
    </div>
  );
}
