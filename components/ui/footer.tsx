import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { BrandIcon } from "@/components/ui/brand-icon";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { site } from "@/lib/site";

export function Footer() {
  const t = getTranslations("components.footer");
  const year = new Date().getFullYear();

  const columns = [
    {
      title: t("productTitle"),
      links: [
        { label: t("features"), href: "/features" },
        { label: t("performance"), href: "/performance" },
        { label: t("download"), href: "/download" },
        { label: t("installGuide"), href: "/download#verify" },
        { label: t("changelog"), href: "/changelog" },
        { label: t("contributors"), href: "/contributors" },
      ],
    },
    {
      title: t("projectTitle"),
      links: [
        { label: t("source"), href: site.github.url, external: true },
        { label: t("releases"), href: site.github.releasesUrl, external: true },
        { label: t("issues"), href: site.github.issuesUrl, external: true },
        { label: t("contributing"), href: site.github.contributingUrl, external: true },
        { label: t("mods"), href: site.github.modsGuideUrl, external: true },
      ],
    },
  ];

  return (
    <footer className="on-dark bg-night text-paper">
      <div className="shell pt-16 pb-9 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="max-w-md">
            <Logo label={t("source")} tone="paper" />
            <p className="mt-5 text-[0.98rem] leading-relaxed text-paper/70">{t("tagline")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DownloadButton label={t("download")} size="sm" />
              <a
                className="inline-flex h-9 items-center gap-2 rounded-xs border border-paper/30 px-3.5 text-[0.8125rem] font-semibold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                href={site.discordUrl}
                rel="noreferrer"
                target="_blank"
              >
                <BrandIcon name="discord" size={15} />
                {t("discord")}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-[0.7rem] font-medium tracking-[0.09em] text-paper/60 uppercase">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-[0.9rem]">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          className="inline-flex items-center gap-1.5 text-paper/80 transition-colors hover:text-paper"
                          href={link.href}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {link.label}
                          <Icon className="text-paper/35" name="arrowUpRight" size={13} />
                        </a>
                      ) : (
                        <Link
                          className="text-paper/80 transition-colors hover:text-paper"
                          href={link.href}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="font-mono text-[0.7rem] font-medium tracking-[0.09em] text-paper/60 uppercase">
                {t("communityTitle")}
              </h2>
              <ul className="mt-4 space-y-2.5 text-[0.9rem]">
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
                    href={site.discordUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <BrandIcon name="discord" size={15} />
                    {t("discord")}
                  </a>
                </li>
                <li>
                  <a
                    className="inline-flex items-center gap-2 text-paper/80 transition-colors hover:text-paper"
                    href={site.github.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <BrandIcon name="github" size={15} />
                    {t("source")}
                  </a>
                </li>
              </ul>
              <p className="mt-6 font-mono text-[0.7rem] leading-relaxed tracking-[0.02em] text-paper/60">
                {t("license")}
                <br />
                Windows 10 / 11 · x64
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-night-line pt-6 text-[0.8rem] leading-relaxed text-paper/60 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <p className="shrink-0">
            © {year} {t("copyright")}
          </p>
          <p className="max-w-2xl lg:text-right">{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
