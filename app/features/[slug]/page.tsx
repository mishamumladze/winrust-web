import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "@/i18n/server";
import {
  featureSlugs,
  features,
  getAdjacentFeatures,
  getFeature,
  modExample,
  type FeatureSlug,
} from "@/content/features";
import { buttonVariants } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { Screenshot } from "@/components/ui/screenshot";
import { truncate } from "@/lib/format";
import { getGitHubSnapshot } from "@/lib/github";
import { createMetadata } from "@/lib/seo";
import { site, githubFileUrl } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const revalidate = 1800;
export const dynamicParams = false;

type Shortcut = { keys: string; label: string };
type Command = { code: string; label: string };

const screenshotFrames = {
  taskbar: "max-w-5xl",
  explorer: "max-w-5xl",
  search: "max-w-3xl",
  taskManager: "max-w-6xl",
  settings: "max-w-5xl",
  notepad: "max-w-3xl",
} as const;

export function generateStaticParams() {
  return featureSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};

  const t = getTranslations("pages.features");
  const name = t(`${feature.messageKey}.name`);
  const tagline = t(`${feature.messageKey}.tagline`);
  const lede = t(`${feature.messageKey}.lede`);

  return createMetadata({
    title: name,
    description: truncate(`${tagline} ${lede}`, 158),
    path: `/features/${feature.slug}`,
    image: `/og/feature-${feature.slug}.png`,
    imageAlt: `${name} — WinRust`,
  });
}

export default async function FeatureDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) notFound();

  const t = getTranslations("pages.features");
  const tDetail = getTranslations("pages.features.detail");
  const tShots = getTranslations("components.screenshots");
  const tPage = getTranslations("components.featurePage");
  const tDownload = getTranslations("pages.download.latest");

  const key = feature.messageKey;
  const name = t(`${key}.name`);
  const plugin = t(`${key}.plugin`);
  const tagline = t(`${key}.tagline`);
  const lede = t(`${key}.lede`);
  const highlights = t.raw(`${key}.highlights`) as string[];
  const body = t.raw(`${key}.body`) as string[];
  const changes = t(`${key}.changes`);
  const note = t(`${key}.note`);
  const shortcuts = t.has(`${key}.shortcuts`)
    ? (t.raw(`${key}.shortcuts`) as Shortcut[])
    : undefined;
  const commands = t.has(`${key}.commands`) ? (t.raw(`${key}.commands`) as Command[]) : undefined;
  const codeCaption = t.has(`${key}.codeCaption`) ? t(`${key}.codeCaption`) : "";
  const codeLabel = t.has(`${key}.codeLabel`) ? t(`${key}.codeLabel`) : "";

  const { previous, next } = getAdjacentFeatures(feature.slug as FeatureSlug);
  const snapshot = await getGitHubSnapshot();
  const latest = snapshot.latestRelease;
  const downloadHref = latest?.installer?.url ?? site.github.latestReleaseUrl;

  const crumbs = [
    { name: t("detail.backLink"), path: "/features" },
    { name, path: `/features/${feature.slug}` },
  ];
  const jsonLd = breadcrumbGraph(crumbs);

  return (
    <>
      <JsonLd data={jsonLd as unknown as Record<string, unknown>} />

      <article>
        <header className="border-b border-line">
          <div className="shell pt-10 pb-12 sm:pt-12 lg:pb-16">
            <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h1 className="display text-[clamp(2.9rem,6.4vw,5.4rem)] text-ink">{name}</h1>
                <p className="display-medium mt-5 max-w-[26ch] text-[clamp(1.4rem,2.4vw,2rem)] text-rust">
                  {tagline}
                </p>
                <p className="measure mt-6 text-[1.06rem] leading-relaxed text-ink-soft">{lede}</p>
              </div>

              <dl className="border-t border-ink lg:col-span-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                    {tPage("pluginLabel")}
                  </dt>
                  <dd className="text-right font-mono text-[0.82rem] font-medium text-ink">
                    {plugin}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                    {tDownload("platform")}
                  </dt>
                  <dd className="text-right font-mono text-[0.82rem] font-medium text-ink">
                    {tDownload("platformValue")}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                  <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                    {tDownload("license")}
                  </dt>
                  <dd className="text-right font-mono text-[0.82rem] font-medium text-ink">
                    {tDownload("licenseValue")}
                  </dd>
                </div>
              </dl>
            </div>

            {feature.screenshot && (
              <figure className={cn("mt-10", screenshotFrames[feature.screenshot])}>
                <div className="rounded-xs bg-night p-2 shadow-[0_26px_60px_-34px_rgba(22,21,19,0.55)] sm:p-3">
                  <Screenshot
                    alt={tShots(feature.screenshot)}
                    name={feature.screenshot}
                    priority
                    sizes="(min-width: 1440px) 1312px, calc(100vw - 40px)"
                  />
                </div>
                <figcaption className="mt-3.5 flex max-w-[78ch] items-start gap-2.5 text-[0.84rem] leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-[0.48rem] size-1.5 shrink-0 bg-rust" />
                  {tDetail("figureCaption")}
                </figcaption>
              </figure>
            )}

            {feature.extraScreenshot && (
              <figure className={cn("mt-10", screenshotFrames[feature.extraScreenshot])}>
                <div className="rounded-xs bg-night p-2 shadow-[0_26px_60px_-34px_rgba(22,21,19,0.55)] sm:p-3">
                  <Screenshot
                    alt={tShots(feature.extraScreenshot)}
                    name={feature.extraScreenshot}
                    sizes="(min-width: 1440px) 1312px, calc(100vw - 40px)"
                  />
                </div>
                <figcaption className="mt-3.5 flex max-w-[78ch] items-start gap-2.5 text-[0.84rem] leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-[0.48rem] size-1.5 shrink-0 bg-rust" />
                  {tDetail("figureCaption")}
                </figcaption>
              </figure>
            )}
          </div>
        </header>

        <div className="section-tight">
          <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-8">
              <h2 className="display-medium text-[1.9rem] text-ink">
                {tDetail("highlightsTitle")}
              </h2>
              <ul className="mt-5 border-t border-ink">
                {highlights.map((item) => (
                  <li className="flex items-start gap-3.5 border-b border-line py-3.5" key={item}>
                    <Icon
                      className="mt-0.5 shrink-0 text-rust"
                      name="check"
                      size={17}
                      strokeWidth={2}
                    />
                    <span className="text-[1rem] leading-relaxed text-ink-soft">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="prose-copy mt-9 max-w-[68ch] text-[1.03rem] leading-[1.75] text-ink-soft">
                {body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>

              {Array.isArray(shortcuts) && shortcuts.length > 0 && (
                <section className="mt-12">
                  <h2 className="display-medium text-[1.65rem] text-ink">
                    {tDetail("shortcutsTitle")}
                  </h2>
                  <dl className="mt-4 border-t border-ink">
                    {shortcuts.map((shortcut) => (
                      <div
                        className="grid gap-2 border-b border-line py-4 sm:grid-cols-[minmax(10rem,auto)_1fr] sm:items-center sm:gap-6"
                        key={shortcut.keys}
                      >
                        <dt>
                          <kbd className="inline-block rounded-xs border border-line-strong bg-paper px-2.5 py-1.5 font-mono text-[0.8rem] font-medium text-ink shadow-[0_1px_0_var(--color-line-strong)]">
                            {shortcut.keys}
                          </kbd>
                        </dt>
                        <dd className="text-[0.96rem] leading-relaxed text-ink-soft">
                          {shortcut.label}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              {Array.isArray(commands) && commands.length > 0 && (
                <section className="mt-12">
                  <h2 className="display-medium text-[1.65rem] text-ink">
                    {tDetail("shortcutsTitle")}
                  </h2>
                  <div className="mt-4 space-y-2.5">
                    {commands.map((command) => (
                      <div
                        className="on-dark flex flex-wrap items-center justify-between gap-4 rounded-xs bg-night px-4 py-3.5 text-paper sm:px-5"
                        key={command.code}
                      >
                        <div className="min-w-0">
                          <code className="block overflow-x-auto font-mono text-[0.9rem] font-medium text-rust-bright">
                            {command.code}
                          </code>
                          <p className="mt-1.5 text-[0.86rem] leading-relaxed text-paper/70">
                            {command.label}
                          </p>
                        </div>
                        <CopyButton tone="dark" value={command.code} />
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {feature.slug === "mods" && (
                <section className="mt-12">
                  <div className="on-dark overflow-hidden rounded-xs border border-night-line bg-night">
                    <div className="flex items-center justify-between gap-4 border-b border-night-line px-5 py-3">
                      <span className="font-mono text-[0.68rem] tracking-[0.06em] text-paper/55 uppercase">
                        {codeLabel}
                      </span>
                      <CopyButton tone="dark" value={modExample} />
                    </div>
                    <pre
                      aria-label={codeLabel}
                      className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-[1.7] text-paper/90 sm:text-[0.84rem]"
                      tabIndex={0}
                    >
                      <code>{modExample}</code>
                    </pre>
                  </div>
                  <p className="mt-3.5 max-w-[68ch] text-[0.86rem] leading-relaxed text-muted">
                    {codeCaption}
                  </p>
                </section>
              )}
            </div>

            <aside className="min-w-0 lg:col-span-4">
              <div className="space-y-7 lg:sticky lg:top-28">
                <div className="rounded-xs border border-line bg-paper p-6">
                  <h2 className="display-medium text-[1.45rem] text-ink">
                    {tDetail("changesTitle")}
                  </h2>
                  <p className="mt-3.5 text-[0.95rem] leading-relaxed text-ink-soft">{changes}</p>
                </div>

                <div className="border-t border-line pt-5">
                  <h2 className="font-mono text-[0.68rem] tracking-[0.08em] text-muted uppercase">
                    {tDetail("noteLabel")}
                  </h2>
                  <p className="mt-2.5 text-[0.93rem] leading-relaxed text-ink-soft">{note}</p>
                </div>

                <div className="space-y-3 border-t border-line pt-6">
                  <DownloadButton
                    className="w-full"
                    href={downloadHref}
                    label={tDetail("downloadCta")}
                    size="md"
                  />
                  <Link
                    className={cn(buttonVariants({ variant: "secondary", size: "md" }), "w-full")}
                    href="/download#install"
                  >
                    {tDetail("allChangesCta")}
                    <Icon name="arrowRight" size={16} />
                  </Link>
                  <a
                    className="link-quiet flex items-center justify-between gap-3 pt-2 text-[0.86rem] font-medium text-ink"
                    href={githubFileUrl(feature.sourcePath)}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {tDetail("sourceLabel")}
                    <Icon name="arrowUpRight" size={15} />
                  </a>
                </div>
              </div>
            </aside>
          </div>

          <nav
            aria-label={tDetail("navLabel")}
            className="shell mt-16 grid border-t border-ink sm:grid-cols-2"
          >
            {previous ? (
              <Link
                className="group flex flex-col gap-1.5 border-b border-line py-6 pr-6 sm:border-b-0 sm:border-r"
                href={`/features/${previous.slug}`}
              >
                <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                  <Icon name="arrowLeft" size={13} />
                  {tDetail("previousLabel")}
                </span>
                <span className="font-display text-[1.7rem] leading-tight font-bold tracking-[-0.03em] text-ink transition-colors group-hover:text-rust">
                  {t(`${previous.messageKey}.name`)}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {next && (
              <Link
                className="group flex flex-col gap-1.5 py-6 sm:items-end sm:pl-6 sm:text-right"
                href={`/features/${next.slug}`}
              >
                <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.08em] text-muted uppercase">
                  {tDetail("nextLabel")}
                  <Icon name="arrowRight" size={13} />
                </span>
                <span className="font-display text-[1.7rem] leading-tight font-bold tracking-[-0.03em] text-ink transition-colors group-hover:text-rust">
                  {t(`${next.messageKey}.name`)}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </article>
    </>
  );
}
