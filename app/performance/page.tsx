import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { BackgroundTable } from "@/components/performance/background-table";
import { BenchmarkTable } from "@/components/performance/benchmark-table";
import { buttonVariants } from "@/components/ui/button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { createMetadata } from "@/lib/seo";
import { githubFileUrl, site } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";

export const metadata: Metadata = createMetadata({
  title: "Performance",
  description:
    "WinRust benchmark results against Windows: file search, opening folders, shell memory, binary size, file copying and ZIP packing, with the original methodology and caveats.",
  path: "/performance",
  image: "/og/performance.png",
});

export default function PerformancePage() {
  const t = getTranslations("pages.performance");
  const caveats = t.raw("caveats.items") as string[];
  const readmeUrl = githubFileUrl("README.md");
  const jsonLd = breadcrumbGraph([{ name: "Performance", path: "/performance" }]);

  return (
    <>
      <JsonLd data={jsonLd as unknown as Record<string, unknown>} />

      <section className="border-b border-line">
        <div className="shell pt-10 pb-10 sm:pt-12 lg:pb-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1 className="display text-[clamp(2.8rem,6vw,5rem)] text-ink lg:col-span-6">
              {t("header.title")}
            </h1>
            <p className="text-[1.04rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {t("header.lede")}
            </p>
          </div>

          <p className="display-medium mt-10 max-w-[30ch] border-t border-ink pt-8 text-[clamp(1.55rem,3vw,2.35rem)] text-ink sm:max-w-[36ch] lg:mt-14">
            {t("headline")}
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {t("table.title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {t("table.lede")}
            </p>
          </div>

          <div className="mt-9">
            <BenchmarkTable />
          </div>

          <p className="mt-5 text-[0.84rem] text-muted">
            <a
              className="link-quiet font-medium text-ink"
              href={`${readmeUrl}#benchmark`}
              rel="noreferrer"
              target="_blank"
            >
              {t("table.source")}
            </a>
          </p>

          <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="display-medium text-[clamp(1.8rem,3vw,2.35rem)] text-ink">
                {t("caveats.title")}
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.98rem] leading-relaxed text-ink-soft">
                {t("caveats.lede")}
              </p>
            </div>

            <ol className="border-t border-ink lg:col-span-8">
              {caveats.map((caveat, index) => (
                <li
                  className="grid grid-cols-[2.4rem_1fr] gap-4 border-b border-line py-4"
                  key={caveat}
                >
                  <span className="font-mono text-[0.78rem] font-medium text-rust tabular">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="max-w-[68ch] text-[0.98rem] leading-relaxed text-ink-soft">
                    {caveat}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-tight border-y border-line bg-paper">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {t("background.title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {t("background.lede")}
            </p>
          </div>

          <div className="mt-9">
            <BackgroundTable />
          </div>

          <div className="mt-7 grid gap-5 lg:grid-cols-12 lg:gap-10">
            <p className="max-w-[68ch] text-[0.94rem] leading-relaxed text-ink-soft lg:col-span-7">
              {t("background.note")}
            </p>
            <p className="text-[0.84rem] text-muted lg:col-span-5 lg:text-right">
              <a
                className="link-quiet font-medium text-ink"
                href={`${readmeUrl}#background-load`}
                rel="noreferrer"
                target="_blank"
              >
                {t("background.source")}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="on-rust bg-rust text-paper">
        <div className="shell section-tight grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,4.6vw,4rem)] text-paper lg:col-span-7">
            {t("cta.title")}
          </h2>
          <div className="lg:col-span-5">
            <p className="text-[1.02rem] leading-relaxed text-paper">{t("cta.body")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DownloadButton label={t("cta.primary")} size="lg" srNote={false} variant="inverse" />
              <Link
                className={buttonVariants({ variant: "outlineLight", size: "lg" })}
                href="/download#install"
              >
                {t("cta.secondary")}
                <Icon name="arrowRight" size={17} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
