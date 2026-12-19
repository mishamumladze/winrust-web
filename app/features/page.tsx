import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { features, type FeatureSlug } from "@/content/features";
import { buttonVariants } from "@/components/ui/button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { Screenshot } from "@/components/ui/screenshot";
import { createMetadata } from "@/lib/seo";
import { breadcrumbGraph } from "@/lib/structured-data";

export const metadata: Metadata = (() => {
  return createMetadata({
    title: "Features",
    description:
      "Explore every part of WinRust: the taskbar, Rust Explorer, NTFS search, Task Manager, disk cleanup, WinTools, Rust Settings and the mod store.",
    path: "/features",
    image: "/og/features.png",
  });
})();

const groups: { key: "shell" | "find" | "extend"; slugs: FeatureSlug[] }[] = [
  { key: "shell", slugs: ["taskbar", "file-manager"] },
  { key: "find", slugs: ["search", "task-manager", "disk-cleanup"] },
  { key: "extend", slugs: ["wintools", "mods"] },
];

export default function FeaturesPage() {
  const t = getTranslations("pages.features");
  const tShots = getTranslations("components.screenshots");
  const tCommon = getTranslations("pages.home");
  const jsonLd = breadcrumbGraph([{ name: "Features", path: "/features" }]);

  return (
    <>
      <JsonLd data={jsonLd as unknown as Record<string, unknown>} />

      <section className="border-b border-line">
        <div className="shell pt-10 pb-12 sm:pt-12 lg:pb-16">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1 className="display text-[clamp(2.8rem,6vw,5rem)] text-ink lg:col-span-7">
              {t("header.title")}
            </h1>
            <p className="text-[1.04rem] leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-9">
              {t("header.lede")}
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          {groups.map((group) => (
            <div
              className="grid gap-6 border-b border-line py-10 first:pt-0 lg:grid-cols-12 lg:gap-10"
              key={group.key}
            >
              <div className="lg:col-span-3">
                <h2 className="display-medium text-[1.85rem] text-ink">
                  {t(`groups.${group.key}`)}
                </h2>
              </div>

              <ul className="lg:col-span-9">
                {group.slugs.map((slug) => {
                  const feature = features.find((item) => item.slug === slug)!;
                  const name = t(`${feature.messageKey}.name`);
                  return (
                    <li className="border-t border-line first:border-t-0" key={feature.slug}>
                      <Link
                        className="group grid gap-5 py-7 md:grid-cols-[1fr_16rem] md:items-center md:gap-10"
                        href={`/features/${feature.slug}`}
                      >
                        <div className="flex items-start gap-5">
                          <span className="mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-xs border border-line-strong text-ink transition-colors group-hover:border-rust group-hover:bg-rust group-hover:text-paper">
                            <Icon name={feature.icon} size={20} />
                          </span>
                          <div>
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <h3 className="font-display text-[clamp(1.65rem,2.6vw,2.15rem)] leading-none font-bold tracking-[-0.03em] [font-stretch:106%] text-ink transition-colors group-hover:text-rust">
                                {name}
                              </h3>
                              <span className="font-mono text-[0.66rem] tracking-[0.05em] text-muted uppercase">
                                {feature.plugin}
                              </span>
                            </div>
                            <p className="mt-3 max-w-[54ch] text-[0.98rem] leading-relaxed text-ink-soft">
                              {t(`${feature.messageKey}.tagline`)}
                            </p>
                            <span className="mt-4 inline-flex items-center gap-2 text-[0.85rem] font-semibold text-ink transition-colors group-hover:text-rust">
                              {t("detail.readMore")}
                              <Icon name="arrowRight" size={15} />
                            </span>
                          </div>
                        </div>

                        <div className="hidden overflow-hidden rounded-xs bg-night p-1.5 md:block">
                          {feature.screenshot ? (
                            <Screenshot
                              alt={tShots(feature.screenshot)}
                              name={feature.screenshot}
                              sizes="(min-width: 1280px) 256px, 26vw"
                            />
                          ) : (
                            <div className="flex aspect-[16/9] items-center justify-center">
                              <Icon
                                className="text-rust-bright"
                                name={feature.icon}
                                size={42}
                                strokeWidth={1.5}
                              />
                            </div>
                          )}
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="on-dark mt-12 flex flex-col gap-5 rounded-xs bg-night p-7 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h2 className="display-medium text-[1.8rem] text-paper">
                {tCommon("closing.title")}
              </h2>
              <p className="mt-2 max-w-[54ch] text-[0.95rem] leading-relaxed text-paper/70">
                {tCommon("closing.body")}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <DownloadButton label={tCommon("hero.primaryCta")} size="md" variant="inverse" />
              <Link
                className={buttonVariants({ variant: "outlineLight", size: "md" })}
                href="/download"
              >
                {tCommon("install.cta")}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
