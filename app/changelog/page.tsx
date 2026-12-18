import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { ChangelogExplorer, type ChangelogEntry } from "@/components/changelog/changelog-explorer";
import { buttonVariants } from "@/components/ui/button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { ReleaseNotes } from "@/components/ui/release-notes";
import { formatBytes, formatDate, formatNumber } from "@/lib/format";
import { getGitHubSnapshot } from "@/lib/github";
import { markdownToPlainText } from "@/lib/release-notes";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";

export const revalidate = 1800;

export const metadata: Metadata = createMetadata({
  title: "Changelog",
  description:
    "Every WinRust release with notes, dates, installer sizes and download links, pulled live from GitHub Releases.",
  path: "/changelog",
  image: "/og/changelog.png",
});

export default async function ChangelogPage() {
  const t = getTranslations("pages.changelog");
  const tLatest = getTranslations("pages.changelog.latest");
  const tArchive = getTranslations("pages.changelog.archive");
  const tRelease = getTranslations("pages.release");
  const tNotes = getTranslations("components.releaseNotes");

  const snapshot = await getGitHubSnapshot();
  const latest = snapshot.latestRelease;

  const entries: ChangelogEntry[] = snapshot.releases.map((release) => ({
    tag: release.tag,
    summary: release.summary || release.name,
    published: formatDate(release.publishedAt),
    searchText: [
      release.tag,
      release.name,
      release.summary,
      markdownToPlainText(release.englishBody).slice(0, 1800),
    ]
      .join(" ")
      .toLowerCase(),
    installerDownloads: release.installerDownloads,
    isLatest: release.tag === latest?.tag,
  }));

  const jsonLd = breadcrumbGraph([{ name: "Changelog", path: "/changelog" }]);

  return (
    <>
      <JsonLd data={jsonLd as unknown as Record<string, unknown>} />

      <section className="border-b border-line">
        <div className="shell pt-10 pb-10 sm:pt-12 lg:pb-12">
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

      {latest ? (
        <section className="section-tight border-b border-line">
          <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:order-1 lg:col-span-8">
              <p className="font-mono text-[0.68rem] tracking-[0.09em] text-rust uppercase">
                {tLatest("label")}
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h2 className="display text-[clamp(2.8rem,5.4vw,4.4rem)] text-ink">{latest.tag}</h2>
                <span className="font-mono text-[0.8rem] text-muted tabular">
                  {formatDate(latest.publishedAt)}
                </span>
              </div>

              <div className="mt-7 border-t border-ink pt-7">
                {latest.englishBody ? (
                  <ReleaseNotes markdown={latest.englishBody} />
                ) : (
                  <p className="text-[1rem] text-ink-soft">{tRelease("noNotes")}</p>
                )}
              </div>
              <p className="mt-6 font-mono text-[0.68rem] leading-relaxed tracking-[0.04em] text-muted">
                {tNotes("note")}
              </p>
            </div>

            <aside className="lg:order-2 lg:col-span-4">
              <div className="on-dark rounded-xs bg-night p-6 text-paper lg:sticky lg:top-28 sm:p-7">
                <p className="font-mono text-[0.66rem] tracking-[0.09em] text-paper/60 uppercase">
                  {tLatest("label")}
                </p>
                <p className="display-condensed mt-3 text-[2.7rem] text-paper">{latest.tag}</p>
                <p className="mt-1.5 font-mono text-[0.76rem] text-paper/60 tabular">
                  {formatDate(latest.publishedAt)}
                </p>

                <dl className="mt-6 border-t border-night-line">
                  <div className="flex items-center justify-between gap-4 border-b border-night-line py-3">
                    <dt className="font-mono text-[0.64rem] tracking-[0.07em] text-paper/60 uppercase">
                      {tRelease("installerSize")}
                    </dt>
                    <dd className="font-mono text-[0.82rem] text-paper tabular">
                      {latest.installer ? formatBytes(latest.installer.size) : "—"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-night-line py-3">
                    <dt className="font-mono text-[0.64rem] tracking-[0.07em] text-paper/60 uppercase">
                      {tRelease("installerDownloads")}
                    </dt>
                    <dd className="font-mono text-[0.82rem] text-paper tabular">
                      {formatNumber(latest.installerDownloads)}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-3">
                  <DownloadButton
                    className="w-full"
                    href={latest.installer?.url ?? site.github.latestReleaseUrl}
                    label={tLatest("download")}
                    srNote={false}
                    variant="inverse"
                  />
                  <Link
                    className={`${buttonVariants({ variant: "outlineLight", size: "md" })} w-full`}
                    href={`/changelog/${latest.tag}`}
                  >
                    {tLatest("readNotes")}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                  <a
                    className="link-quiet flex items-center justify-between gap-3 pt-2 text-[0.86rem] font-medium text-paper/80"
                    href={latest.htmlUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {tLatest("allNotes")}
                    <Icon name="arrowUpRight" size={15} />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>
      ) : (
        <section className="section-tight border-b border-line">
          <div className="shell">
            <p className="border-t border-ink pt-6 text-[1rem] text-ink-soft">
              {tArchive("empty")}
            </p>
            <a
              className="link-quiet mt-4 inline-flex items-center gap-2 font-semibold text-ink"
              href={site.github.releasesUrl}
              rel="noreferrer"
              target="_blank"
            >
              {tLatest("allNotes")}
              <Icon name="arrowUpRight" size={16} />
            </a>
          </div>
        </section>
      )}

      <section className="section-tight bg-paper">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {tArchive("title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {tArchive("lede")}
            </p>
          </div>

          <ChangelogExplorer entries={entries} />

          <p className="mt-7 text-[0.84rem] text-muted">
            {tArchive("sourceNote")}:{" "}
            <a
              className="link-quiet font-medium text-ink"
              href={site.github.releasesUrl}
              rel="noreferrer"
              target="_blank"
            >
              github.com/{site.github.owner}/{site.github.repo}/releases
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
