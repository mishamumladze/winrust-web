import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "@/i18n/server";
import { buttonVariants } from "@/components/ui/button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { ReleaseNotes } from "@/components/ui/release-notes";
import { formatBytes, formatDate, formatNumber } from "@/lib/format";
import { getGitHubSnapshot } from "@/lib/github";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const revalidate = 1800;
export const dynamicParams = true;

type PageProps = { params: Promise<{ tag: string }> };

function safeDecode(tag: string) {
  try {
    return decodeURIComponent(tag);
  } catch {
    return tag;
  }
}

export async function generateStaticParams() {
  const snapshot = await getGitHubSnapshot();
  return snapshot.releases.map((release) => ({ tag: release.tag }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const decoded = safeDecode(tag);
  const snapshot = await getGitHubSnapshot();
  const release = snapshot.releases.find((item) => item.tag === decoded);
  const t = getTranslations("pages.release");

  if (!release) {
    return createMetadata({
      title: t("unavailableTitle"),
      description: t("unavailableBody", { tag: decoded }),
      path: `/changelog/${decoded}`,
      image: "/og/changelog.png",
    });
  }

  const size = release.installer ? formatBytes(release.installer.size) : "—";
  const date = formatDate(release.publishedAt);
  const downloads = formatNumber(release.installerDownloads);

  return createMetadata({
    title: t("metaTitle", { tag: release.tag }),
    description: t("metaDescription", {
      tag: release.tag,
      date,
      size,
      downloads,
    }),
    path: `/changelog/${release.tag}`,
    image: "/og/changelog.png",
    type: "article",
    publishedTime: release.publishedAt,
    modifiedTime: release.publishedAt,
  });
}

export default async function ReleasePage({ params }: PageProps) {
  const { tag } = await params;
  const decoded = safeDecode(tag);
  const snapshot = await getGitHubSnapshot();
  const release = snapshot.releases.find((item) => item.tag === decoded);
  if (!release) notFound();

  const t = getTranslations("pages.release");
  const tNotes = getTranslations("components.releaseNotes");

  const { releases, latestRelease } = snapshot;
  const index = releases.findIndex((item) => item.tag === release.tag);
  const newer = index > 0 ? releases[index - 1] : null;
  const older = index < releases.length - 1 ? releases[index + 1] : null;
  const isLatest = latestRelease?.tag === release.tag;
  const published = formatDate(release.publishedAt);

  const priority = ["WinRust.exe", "manifest.txt", "manifest.sig"];
  const assets = [...release.assets].sort((a, b) => {
    const ai = priority.indexOf(a.name);
    const bi = priority.indexOf(b.name);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    return a.name.localeCompare(b.name);
  });

  const jsonLd = breadcrumbGraph([
    { name: "Changelog", path: "/changelog" },
    { name: release.tag, path: `/changelog/${release.tag}` },
  ]);

  return (
    <>
      <JsonLd data={jsonLd as unknown as Record<string, unknown>} />

      <article>
        <header className="border-b border-line">
          <div className="shell pt-10 pb-10 sm:pt-12">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <h1 className="display text-[clamp(2.9rem,6.4vw,5.3rem)] text-ink">{release.tag}</h1>
              <time
                className="font-mono text-[0.82rem] text-muted tabular"
                dateTime={release.publishedAt}
              >
                {published}
              </time>
            </div>
          </div>
        </header>

        <div className="section-tight">
          <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:order-1 lg:col-span-8">
              {!isLatest && latestRelease && (
                <div className="mb-8 border-t border-ink bg-paper px-5 py-4">
                  <h2 className="display-medium text-[1.25rem] text-ink">{t("notLatestTitle")}</h2>
                  <p className="mt-1.5 text-[0.93rem] leading-relaxed text-ink-soft">
                    {t("notLatestBody", { tag: release.tag, latest: latestRelease.tag })}{" "}
                    <Link
                      className="link-quiet font-semibold text-ink"
                      href={`/changelog/${latestRelease.tag}`}
                    >
                      {t("latestLink")}
                    </Link>
                  </p>
                </div>
              )}

              {release.englishBody ? (
                <ReleaseNotes markdown={release.englishBody} />
              ) : (
                <p className="border-t border-ink pt-6 text-[1rem] text-ink-soft">{t("noNotes")}</p>
              )}

              <p className="mt-6 font-mono text-[0.68rem] leading-relaxed tracking-[0.04em] text-muted">
                {tNotes("note")}
              </p>

              <section className="mt-12">
                <h2 className="display-medium text-[1.65rem] text-ink">{t("assetsTitle")}</h2>
                <p className="mt-2 max-w-[60ch] text-[0.94rem] leading-relaxed text-ink-soft">
                  {t("assetsLede")}
                </p>

                {assets.length > 0 ? (
                  <div
                    aria-label={t("assetsTitle")}
                    className="scroll-x mt-5"
                    role="region"
                    tabIndex={0}
                  >
                    <table className="ruled-table min-w-[38rem]">
                      <thead>
                        <tr>
                          <th scope="col">{t("assetName")}</th>
                          <th scope="col">{t("assetSize")}</th>
                          <th scope="col">{t("assetDownloads")}</th>
                          <th className="text-right" scope="col">
                            {t("assetDownload")}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {assets.map((asset) => (
                          <tr key={asset.name}>
                            <td className="font-mono text-[0.84rem] font-medium text-ink">
                              {asset.name}
                            </td>
                            <td className="font-mono text-[0.82rem] whitespace-nowrap text-ink-soft tabular">
                              {formatBytes(asset.size)}
                            </td>
                            <td className="font-mono text-[0.82rem] whitespace-nowrap text-ink-soft tabular">
                              {formatNumber(asset.downloadCount)}
                            </td>
                            <td className="text-right">
                              <a
                                className="link-quiet inline-flex items-center gap-1.5 whitespace-nowrap text-[0.86rem] font-semibold text-ink"
                                href={asset.url}
                                rel="noreferrer"
                                target="_blank"
                              >
                                {t("assetDownload")}
                                <Icon name="download" size={14} />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="mt-5 border-t border-line pt-5 text-[0.94rem] text-ink-soft">—</p>
                )}
              </section>

              {(older || newer) && (
                <nav
                  aria-label={t("navLabel")}
                  className="mt-14 grid border-t border-ink sm:grid-cols-2"
                >
                  {older ? (
                    <Link
                      className="group flex flex-col gap-1.5 border-b border-line py-6 pr-6 sm:border-r sm:border-b-0"
                      href={`/changelog/${older.tag}`}
                    >
                      <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                        <Icon name="arrowLeft" size={13} />
                        {t("older")}
                      </span>
                      <span className="font-display text-[1.6rem] font-bold tracking-[-0.03em] text-ink transition-colors group-hover:text-rust">
                        {older.tag}
                      </span>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" />
                  )}
                  {newer && (
                    <Link
                      className="group flex flex-col gap-1.5 py-6 sm:items-end sm:pl-6 sm:text-right"
                      href={`/changelog/${newer.tag}`}
                    >
                      <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                        {t("newer")}
                        <Icon name="arrowRight" size={13} />
                      </span>
                      <span className="font-display text-[1.6rem] font-bold tracking-[-0.03em] text-ink transition-colors group-hover:text-rust">
                        {newer.tag}
                      </span>
                    </Link>
                  )}
                </nav>
              )}
            </div>

            <aside className="order-first min-w-0 lg:order-2 lg:col-span-4">
              <div className="on-dark rounded-xs bg-night p-6 text-paper lg:sticky lg:top-28 sm:p-7">
                <p className="font-mono text-[0.66rem] tracking-[0.09em] text-paper/60 uppercase">
                  {isLatest ? t("latestLabel") : t("releaseLabel")}
                </p>
                <p className="display-condensed mt-3 text-[2.8rem] text-paper">{release.tag}</p>
                <p className="mt-1.5 font-mono text-[0.76rem] text-paper/60 tabular">{published}</p>

                <dl className="mt-6 border-t border-night-line">
                  <div className="flex items-center justify-between gap-4 border-b border-night-line py-3">
                    <dt className="font-mono text-[0.64rem] tracking-[0.07em] text-paper/60 uppercase">
                      {t("installerSize")}
                    </dt>
                    <dd className="font-mono text-[0.82rem] text-paper tabular">
                      {release.installer ? formatBytes(release.installer.size) : "—"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-night-line py-3">
                    <dt className="font-mono text-[0.64rem] tracking-[0.07em] text-paper/60 uppercase">
                      {t("installerDownloads")}
                    </dt>
                    <dd className="font-mono text-[0.82rem] text-paper tabular">
                      {formatNumber(release.installerDownloads)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-3">
                  <DownloadButton
                    className="w-full"
                    href={release.installer?.url ?? site.github.releasesUrl}
                    label={
                      release.installer
                        ? t("downloadCta", { tag: release.tag })
                        : t("downloadLatestCta")
                    }
                    srNote={false}
                    variant="inverse"
                  />
                  <a
                    className={cn(
                      buttonVariants({ variant: "outlineLight", size: "md" }),
                      "w-full",
                    )}
                    href={release.htmlUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {t("githubCta")}
                    <Icon name="arrowUpRight" size={16} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
