import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { BenchmarkHighlights } from "@/components/performance/benchmark-highlights";
import { FeatureIndex } from "@/components/home/feature-index";
import { LooksRail } from "@/components/home/looks-rail";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buttonVariants } from "@/components/ui/button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { Screenshot } from "@/components/ui/screenshot";
import { formatBytes, formatDate, formatNumber } from "@/lib/format";
import { getGitHubSnapshot } from "@/lib/github";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { websiteGraph } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const revalidate = 1800;

export async function generateMetadata(): Promise<Metadata> {
  const t = getTranslations("pages.home.meta");
  return createMetadata({
    title: `WinRust — ${t("title")}`,
    description: t("description"),
    path: "/",
    absoluteTitle: true,
  });
}

export default async function HomePage() {
  const t = getTranslations("pages.home");
  const tDownload = getTranslations("pages.download.latest");
  const tBoard = getTranslations("components.githubBoard");
  const tShots = getTranslations("components.screenshots");
  const tFooter = getTranslations("components.footer");
  const snapshot = await getGitHubSnapshot();

  const latest = snapshot.latestRelease;
  const repo = snapshot.repo;
  const installerSize = latest?.installer ? formatBytes(latest.installer.size) : null;
  const releasedAt = latest ? formatDate(latest.publishedAt) : null;
  const installPaths = t.raw("install.paths") as { name: string; body: string }[];
  const latestContributors = snapshot.contributors.slice(0, 10);

  const jsonLd = websiteGraph(
    latest
      ? {
          version: latest.tag,
          fileSize: installerSize ?? "unknown",
          publishedAt: latest.publishedAt,
        }
      : null,
  );

  return (
    <>
      <JsonLd data={jsonLd as unknown as Record<string, unknown>} />

      {/* ---------- Hero ---------- */}
      <section className="overflow-hidden border-b border-line">
        <div className="shell pt-9 pb-12 sm:pt-12 lg:pt-16 lg:pb-20">
          <div className="grid items-end gap-x-10 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="motion-rise flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.7rem] tracking-[0.06em] text-ink-soft uppercase">
                <span className="inline-flex items-center gap-2 border border-line-strong bg-paper px-2.5 py-1.5">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                  {latest ? latest.tag : tDownload("platformValue")}
                </span>
                {installerSize && <span>{installerSize}</span>}
                <span aria-hidden="true" className="text-line-strong">
                  /
                </span>
                <span>{tDownload("platformValue")}</span>
              </div>

              <h1 className="display motion-rise mt-7 text-[clamp(2.7rem,7.3vw,5.85rem)] text-ink [--motion-delay:1]">
                {t("hero.titleLead")} <span className="block text-rust">{t("hero.titleTail")}</span>
              </h1>

              <p className="measure motion-rise mt-7 text-[1.08rem] leading-[1.65] text-ink-soft [--motion-delay:2] sm:text-[1.16rem]">
                {t("hero.lede")}
              </p>

              <div className="motion-rise mt-8 flex flex-col gap-3 [--motion-delay:3] sm:flex-row sm:flex-wrap sm:items-center">
                <DownloadButton
                  className="w-full sm:w-auto"
                  label={t("hero.primaryCta")}
                  size="lg"
                />
                <Link
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "w-full sm:w-auto",
                  )}
                  href="/download#try"
                >
                  <Icon name="clock" size={17} strokeWidth={2} />
                  {t("hero.secondaryCta")}
                </Link>
              </div>
              <p className="motion-rise mt-4 text-[0.86rem] leading-relaxed text-muted [--motion-delay:4]">
                {t("hero.secondaryNote")}
              </p>
            </div>

            <dl className="motion-rise border-t border-ink [--motion-delay:2] lg:col-span-4">
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                  {tDownload("title")}
                </dt>
                <dd className="font-mono text-[0.85rem] font-medium text-ink tabular">
                  {latest ? latest.tag : "—"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                  {tDownload("released")}
                </dt>
                <dd className="font-mono text-[0.85rem] font-medium text-ink tabular">
                  {releasedAt ?? "—"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                  {tDownload("installer")}
                </dt>
                <dd className="font-mono text-[0.85rem] font-medium text-ink tabular">
                  {installerSize ?? "—"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                  {tDownload("license")}
                </dt>
                <dd className="font-mono text-[0.85rem] font-medium text-ink">
                  {tDownload("licenseValue")}
                </dd>
              </div>
            </dl>
          </div>

          <figure className="motion-plate mt-12 [--motion-delay:3] lg:mt-16">
            <div className="bg-night p-2 shadow-[0_26px_60px_-30px_rgba(22,21,19,0.55)] sm:p-3">
              <Screenshot
                alt={tShots("taskbar")}
                name="taskbar"
                priority
                sizes="(min-width: 1440px) 1312px, calc(100vw - 40px)"
              />
            </div>
            <figcaption className="mt-3.5 flex max-w-[78ch] items-start gap-2.5 text-[0.84rem] leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-[0.48rem] size-1.5 shrink-0 bg-rust" />
              {t("hero.figureCaption")}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Feature index ---------- */}
      <section className="section border-b border-line bg-paper" id="components">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.5rem,4.8vw,4.05rem)] text-ink lg:col-span-7">
              {t("index.title")}
            </h2>
            <p className="text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-9">
              {t("index.lede")}
            </p>
          </div>

          <FeatureIndex />

          <div className="mt-9">
            <Link
              className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-ink transition-colors hover:text-rust"
              href="/features"
            >
              {t("index.cta")}
              <Icon name="arrowRight" size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Benchmarks ---------- */}
      <section className="on-dark section bg-night text-paper" id="performance">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.5rem,4.8vw,4.05rem)] text-paper lg:col-span-7">
              {t("benchmark.title")}
            </h2>
            <p className="text-[1.02rem] leading-relaxed text-paper/75 lg:col-span-4 lg:col-start-9">
              {t("benchmark.lede")}
            </p>
          </div>

          <BenchmarkHighlights />

          <div className="mt-10 flex flex-col gap-5 border-t border-night-line pt-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[64ch] text-[0.86rem] leading-relaxed text-paper/55">
              {t("benchmark.caveat")}
            </p>
            <Link
              className="inline-flex shrink-0 items-center gap-2 text-[0.95rem] font-semibold text-paper transition-colors hover:text-rust-bright"
              href="/performance"
            >
              {t("benchmark.cta")}
              <Icon name="arrowRight" size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Looks ---------- */}
      <section className="section border-b border-line" id="looks">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.5rem,4.8vw,4.05rem)] text-ink lg:col-span-7">
              {t("looks.title")}
            </h2>
            <p className="text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-9">
              {t("looks.lede")}
            </p>
          </div>

          <LooksRail />
        </div>
      </section>

      {/* ---------- Install paths ---------- */}
      <section className="section border-b border-line bg-paper" id="install">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.5rem,4.8vw,4.05rem)] text-ink lg:col-span-8">
              {t("install.title")}
            </h2>
            <p className="text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-4">
              {t("install.lede")}
            </p>
          </div>

          <div className="mt-12 grid border-t border-ink md:grid-cols-3">
            {installPaths.map((path, index) => (
              <div
                className={cn(
                  "border-b border-line py-7 md:border-b-0 md:py-8",
                  index > 0 && "md:border-l md:border-line md:pl-8",
                  index < installPaths.length - 1 && "md:pr-8",
                )}
                key={path.name}
              >
                <h3 className="display-medium text-[1.65rem] text-ink">{path.name}</h3>
                <p className="mt-3.5 max-w-[38ch] text-[0.96rem] leading-relaxed text-ink-soft">
                  {path.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link className={buttonVariants({ variant: "primary", size: "md" })} href="/download">
              {t("install.cta")}
              <Icon name="arrowRight" size={17} strokeWidth={2} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 text-[0.93rem] font-semibold text-ink transition-colors hover:text-rust"
              href="/download#install"
            >
              {t("install.changesCta")}
              <Icon name="arrowUpRight" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Open source / GitHub ---------- */}
      <section className="section" id="open-source">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2.6rem,4.7vw,4.1rem)] text-ink">
              {t("open.title")}
            </h2>
            <p className="measure mt-6 text-[1.03rem] leading-relaxed text-ink-soft">
              {t("open.lede")}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                className={buttonVariants({ variant: "secondary", size: "md" })}
                href="/changelog"
              >
                {t("open.releaseNotesCta")}
                <Icon name="arrowRight" size={16} />
              </Link>
              <a
                className={buttonVariants({ variant: "quiet", size: "md" })}
                href={site.github.url}
                rel="noreferrer"
                target="_blank"
              >
                <BrandIcon name="github" size={17} />
                {t("open.starCta")}
              </a>
            </div>

            {latestContributors.length > 0 && (
              <div className="mt-10 border-t border-line pt-6">
                <div className="flex items-center">
                  <ul aria-hidden="true" className="flex -space-x-2.5">
                    {latestContributors.map((person) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <li key={person.login}>
                        <img
                          alt=""
                          className="size-9 rounded-full bg-paper object-cover ring-2 ring-bone"
                          height={36}
                          loading="lazy"
                          src={person.avatarUrl}
                          width={36}
                        />
                      </li>
                    ))}
                  </ul>
                  {snapshot.creditedContributorCount > latestContributors.length && (
                    <span className="ml-3 font-mono text-[0.72rem] tracking-[0.04em] text-muted">
                      +{snapshot.creditedContributorCount - latestContributors.length}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem] font-semibold">
                  <Link className="link-quiet" href="/contributors">
                    {t("open.contributorsCta")}
                  </Link>
                  <Link className="link-quiet" href="/changelog">
                    {t("open.releasesCta")}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="on-dark rounded-xs bg-night p-6 text-paper shadow-[0_24px_55px_-34px_rgba(22,21,19,0.6)] sm:p-9">
              {latest ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[0.66rem] tracking-[0.09em] text-paper/60 uppercase">
                      {tBoard("latestRelease")}
                    </p>
                    {snapshot.build && (
                      <a
                        className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.06em] text-paper/55 uppercase transition-colors hover:text-paper"
                        href={snapshot.build.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full",
                            snapshot.build.state === "success" && "bg-[#4ade80]",
                            snapshot.build.state === "failure" && "bg-rust-bright",
                            (snapshot.build.state === "pending" ||
                              snapshot.build.state === "unknown") &&
                              "bg-gold",
                          )}
                        />
                        {tBoard("build")}: {snapshot.build.label}
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <p className="display-condensed text-[clamp(2.8rem,5vw,3.9rem)] text-paper">
                      {latest.tag}
                    </p>
                    <p className="font-mono text-[0.78rem] text-paper/60">
                      {formatDate(latest.publishedAt)}
                    </p>
                  </div>

                  {latest.summary && (
                    <p className="mt-4 max-w-[58ch] text-[1.02rem] leading-relaxed text-paper/75">
                      {latest.summary}
                    </p>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.9rem] font-semibold">
                    <Link
                      className="inline-flex items-center gap-2 text-paper transition-colors hover:text-rust-bright"
                      href={`/changelog/${latest.tag}`}
                    >
                      {tBoard("viewRelease")}
                      <Icon name="arrowRight" size={16} />
                    </Link>
                    <Link
                      className="inline-flex items-center gap-2 text-paper/65 transition-colors hover:text-paper"
                      href="/changelog"
                    >
                      {tBoard("allReleases")}
                    </Link>
                  </div>
                </>
              ) : (
                <div>
                  <p className="font-mono text-[0.66rem] tracking-[0.09em] text-paper/60 uppercase">
                    {tBoard("latestRelease")}
                  </p>
                  <p className="mt-4 max-w-[46ch] text-[1.05rem] leading-relaxed text-paper/80">
                    {tBoard("unavailable")}
                  </p>
                  <a
                    className="mt-6 inline-flex items-center gap-2 font-semibold text-paper transition-colors hover:text-rust-bright"
                    href={site.github.releasesUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {tBoard("allReleases")}
                    <Icon name="arrowUpRight" size={16} />
                  </a>
                </div>
              )}

              {repo && (
                <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-night-line pt-7 sm:grid-cols-3">
                  <div>
                    <dd className="display-condensed text-[2rem] text-paper tabular">
                      {formatNumber(repo.stars)}
                    </dd>
                    <dt className="mt-1 text-[0.82rem] text-paper/55">{tBoard("stars")}</dt>
                  </div>
                  <div>
                    <dd className="display-condensed text-[2rem] text-paper tabular">
                      {formatNumber(repo.forks)}
                    </dd>
                    <dt className="mt-1 text-[0.82rem] text-paper/55">{tBoard("forks")}</dt>
                  </div>
                  <div>
                    <dd className="display-condensed text-[2rem] text-paper tabular">
                      {formatNumber(snapshot.creditedContributorCount)}
                    </dd>
                    <dt className="mt-1 text-[0.82rem] text-paper/55">{tBoard("contributors")}</dt>
                  </div>
                  <div>
                    <dd className="display-condensed text-[2rem] text-paper tabular">
                      {formatNumber(snapshot.releases.length)}
                    </dd>
                    <dt className="mt-1 text-[0.82rem] text-paper/55">{tBoard("releases")}</dt>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dd className="display-condensed text-[2rem] text-paper tabular">
                      {formatNumber(snapshot.installerDownloads)}
                    </dd>
                    <dt className="mt-1 text-[0.82rem] text-paper/55">
                      {tBoard("installerDownloads")}
                    </dt>
                  </div>
                </dl>
              )}
            </div>
            <p className="mt-4 text-[0.8rem] text-muted">
              {tFooter("source")}:{" "}
              <a
                className="link-quiet font-medium text-ink"
                href={site.github.url}
                rel="noreferrer"
                target="_blank"
              >
                github.com/{site.github.owner}/{site.github.repo}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Closing CTA ---------- */}
      <section className="on-rust bg-rust text-paper" id="closing">
        <div className="shell section grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] text-paper lg:col-span-7">
            {t("closing.title")}
          </h2>
          <div className="lg:col-span-5">
            <p className="text-[1.04rem] leading-relaxed text-paper">{t("closing.body")}</p>
            <div className="mt-7">
              <DownloadButton
                label={t("hero.primaryCta")}
                size="lg"
                srNote={false}
                variant="inverse"
              />
            </div>
            <p className="mt-5 flex items-start gap-2.5 text-[0.84rem] leading-relaxed text-paper">
              <Icon className="mt-0.5 shrink-0" name="shieldAlert" size={16} />
              {t("closing.note")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
