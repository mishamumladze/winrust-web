"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { features, getFeature, type FeatureSlug } from "@/content/features";
import { Icon } from "@/components/ui/icon";
import { Screenshot } from "@/components/ui/screenshot";
import { cn } from "@/lib/utils";

export function FeatureIndex() {
  const tFeatures = useTranslations("pages.features");
  const tIndex = useTranslations("components.featureIndex");
  const tScreenshots = useTranslations("components.screenshots");
  const reduceMotion = useReducedMotion();
  const [activeSlug, setActiveSlug] = useState<FeatureSlug>("taskbar");
  const active = getFeature(activeSlug) ?? features[0];

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
      <ul aria-label={tIndex("indexLabel")} className="self-start border-t border-ink">
        {features.map((feature) => {
          const isActive = feature.slug === active.slug;
          return (
            <li className="border-b border-line" key={feature.slug}>
              <Link
                className={cn(
                  "group grid grid-cols-[auto_1fr_auto] items-start gap-4 px-1 py-5 transition-colors duration-200 sm:items-center sm:gap-5 sm:px-4",
                  isActive ? "lg:bg-invert" : "lg:hover:bg-paper",
                )}
                href={`/features/${feature.slug}`}
                onFocus={() => setActiveSlug(feature.slug)}
                onMouseEnter={() => setActiveSlug(feature.slug)}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xs border transition-colors duration-200 sm:mt-0",
                    isActive
                      ? "border-rust bg-rust text-paper lg:border-rust-on-invert/30 lg:bg-rust-on-invert/10 lg:text-rust-on-invert"
                      : "border-line-strong text-ink group-hover:border-ink",
                  )}
                >
                  <Icon name={feature.icon} size={19} />
                </span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span
                      className={cn(
                        "font-display text-[1.45rem] leading-tight font-bold tracking-[-0.03em] [font-stretch:106%] transition-colors sm:text-[1.7rem]",
                        isActive ? "lg:text-on-invert" : "text-ink",
                      )}
                    >
                      {tFeatures(`${feature.messageKey}.name`)}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[0.66rem] tracking-[0.05em] uppercase transition-colors",
                        isActive ? "text-muted lg:text-on-invert/60" : "text-muted",
                      )}
                    >
                      {feature.plugin}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "mt-1.5 block max-w-[46ch] text-[0.94rem] leading-relaxed transition-colors",
                      isActive ? "text-ink-soft lg:text-on-invert/75" : "text-ink-soft",
                    )}
                  >
                    {tFeatures(`${feature.messageKey}.tagline`)}
                  </span>
                </span>

                <span
                  className={cn(
                    "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 sm:mt-0",
                    isActive
                      ? "border-rust bg-rust text-paper lg:border-rust-on-invert lg:bg-rust-on-invert lg:text-on-invert"
                      : "border-line-strong text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-paper",
                  )}
                >
                  <Icon name="arrowUpRight" size={16} strokeWidth={2} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <aside aria-hidden="true" className="hidden self-start lg:block">
        <div className="on-dark overflow-hidden rounded-xs border border-night-line bg-night">
          <div className="flex h-[25rem] items-center xl:h-[28rem]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="w-full"
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                key={active.slug}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {active.screenshot ? (
                  <Screenshot
                    alt={tScreenshots(active.screenshot)}
                    name={active.screenshot}
                    sizes="(min-width: 1280px) 46vw, (min-width: 1024px) 42vw, 100vw"
                  />
                ) : (
                  <div className="flex min-h-[25rem] flex-col justify-between px-7 py-8 xl:min-h-[28rem]">
                    <Icon
                      className="text-rust-bright"
                      name={active.icon}
                      size={56}
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="max-w-[20ch] text-[0.72rem] leading-relaxed tracking-[0.06em] text-paper/60 uppercase">
                        {tIndex("noScreenshot")}
                      </p>
                      <p className="mt-4 font-display text-[2.4rem] leading-[0.95] font-extrabold tracking-[-0.03em] text-paper [font-stretch:112%]">
                        {tFeatures(`${active.messageKey}.name`)}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-night-line px-5 py-3.5">
            <span className="truncate font-mono text-[0.68rem] tracking-[0.06em] text-paper/60 uppercase">
              {active.plugin}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.82rem] font-semibold text-paper/80">
              {tIndex("open", { name: tFeatures(`${active.messageKey}.name`) })}
              <Icon name="arrowRight" size={14} />
            </span>
          </div>
        </div>
        <p className="mt-3 font-mono text-[0.68rem] leading-relaxed tracking-[0.04em] text-muted">
          {tIndex("hint")}
        </p>
      </aside>
    </div>
  );
}
