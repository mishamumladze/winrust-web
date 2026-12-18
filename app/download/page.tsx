import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { buttonVariants } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon, type IconName } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { formatBytes, formatDate, formatNumber } from "@/lib/format";
import { getGitHubSnapshot, type Release } from "@/lib/github";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbGraph, faqGraph } from "@/lib/structured-data";

export const revalidate = 1800;

export const metadata: Metadata = createMetadata({
  title: "Download",
  description:
    "Download the latest WinRust installer for Windows 10 and 11 x64 from GitHub Releases, verify its SHA-256 hash, and choose what gets installed.",
  path: "/download",
  image: "/og/download.png",
});

type InstallPath = { name: string; body: string };
type WarningItem = { title: string; body: string };
type FaqItem = { question: string; answer: string };

const warningIcons: IconName[] = ["shieldAlert", "triangleAlert", "rotateCcw", "monitor", "trash"];

function assetUrl(release: Release | null, name: string) {
  return release?.assets.find((asset) => asset.name === name)?.url ?? null;
}

export default async function DownloadPage() {
  const t = getTranslations("pages.download");
  const tLatest = getTranslations("pages.download.latest");
  const tVerify = getTranslations("pages.download.verify");
  const tInstall = getTranslations("pages.download.install");
  const tWarnings = getTranslations("pages.download.warnings");
  const tRequirements = getTranslations("pages.download.requirements");
  const tOlder = getTranslations("pages.download.older");
  const tFaq = getTranslations("pages.download.faq");

  const snapshot = await getGitHubSnapshot();
  const latest = snapshot.latestRelease;
  const manifest = snapshot.latestManifest;
  const installer = latest?.installer ?? null;
  const installerSize = installer ? formatBytes(installer.size) : null;
  const releasedAt = latest ? formatDate(latest.publishedAt) : null;
  const downloadHref = installer?.url ?? site.github.latestReleaseUrl;
  const manifestUrl = assetUrl(latest, "manifest.txt");
  const signatureUrl = assetUrl(latest, "manifest.sig");
  const olderReleases = snapshot.releases
    .filter((release) => release.tag !== latest?.tag)
    .slice(0, 8);

  const installPaths = tInstall.raw("paths") as InstallPath[];
  const warnings = tWarnings.raw("items") as WarningItem[];
  const requirements = tRequirements.raw("items") as string[];
  const faqItems = tFaq.raw("items") as FaqItem[];

  const jsonLd = [breadcrumbGraph([{ name: "Download", path: "/download" }]), faqGraph(faqItems)];

  return (
    <>
      {jsonLd.map((graph, index) => (
        <JsonLd data={graph as unknown as Record<string, unknown>} key={index} />
      ))}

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

          {latest ? (
            <div className="on-dark mt-10 rounded-xs bg-night p-6 text-paper shadow-[0_26px_60px_-34px_rgba(22,21,19,0.55)] sm:p-9 lg:p-10">
              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[0.68rem] tracking-[0.09em] text-paper/55 uppercase">
                    {tLatest("title")}
                  </p>
                  <p className="display-condensed mt-3 text-[clamp(3.3rem,7vw,5.4rem)] text-paper">
                    {latest.tag}
                  </p>
                  <p className="mt-2 font-mono text-[0.8rem] text-paper/55 tabular">{releasedAt}</p>

                  {latest.summary && (
                    <p className="mt-5 max-w-[52ch] text-[1.02rem] leading-relaxed text-paper/80">
                      {latest.summary}
                    </p>
                  )}

                  <div className="mt-8 flex flex-wrap gap-3">
                    <DownloadButton
                      href={downloadHref}
                      label={tLatest("downloadCta")}
                      size="lg"
                      srNote={false}
                      variant="inverse"
                    />
                    <Link
                      className={buttonVariants({ variant: "outlineLight", size: "lg" })}
                      href={`/changelog/${latest.tag}`}
                    >
                      {tLatest("releaseNotes")}
                      <Icon name="arrowRight" size={17} strokeWidth={2} />
                    </Link>
                  </div>
                </div>

                <dl className="border-t border-night-line lg:col-span-5 lg:border-t-0 lg:border-l lg:border-night-line lg:pl-9">
                  {[
                    { label: tLatest("released"), value: releasedAt },
                    { label: tLatest("installer"), value: installerSize },
                    { label: tLatest("platform"), value: tLatest("platformValue") },
                    { label: tLatest("license"), value: tLatest("licenseValue") },
                    {
                      label: tLatest("downloads"),
                      value: formatNumber(snapshot.installerDownloads),
                    },
                  ].map((row) => (
                    <div
                      className="flex items-baseline justify-between gap-4 border-b border-night-line py-3.5"
                      key={row.label}
                    >
                      <dt className="font-mono text-[0.66rem] tracking-[0.08em] text-paper/60 uppercase">
                        {row.label}
                      </dt>
                      <dd className="text-right font-mono text-[0.84rem] font-medium text-paper tabular">
                        {row.value ?? "—"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <p className="mt-8 flex max-w-[82ch] items-start gap-2.5 border-t border-night-line pt-5 text-[0.84rem] leading-relaxed text-paper/65">
                <Icon className="mt-0.5 shrink-0" name="shieldAlert" size={16} />
                {tLatest("signedNote")}
              </p>
            </div>
          ) : (
            <div className="on-dark mt-10 rounded-xs bg-night p-8 text-paper sm:p-10">
              <h2 className="display-medium text-[1.9rem] text-paper">
                {tLatest("unavailableTitle")}
              </h2>
              <p className="mt-3 max-w-[54ch] text-[1rem] leading-relaxed text-paper/75">
                {tLatest("unavailableBody")}
              </p>
              <div className="mt-6">
                <DownloadButton
                  href={site.github.releasesUrl}
                  label={tLatest("allReleases")}
                  variant="inverse"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- Verify before running ---------- */}
      <section className="section-tight border-b border-line bg-paper" id="verify">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {tVerify("title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {tVerify("lede")}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 rounded-xs border border-line bg-bone p-5 sm:p-6 lg:col-span-7">
              <p className="font-mono text-[0.68rem] tracking-[0.07em] text-muted uppercase">
                {tVerify("hashLabel", { tag: latest?.tag ?? "latest" })}
              </p>

              {manifest ? (
                <>
                  <code className="mt-3 block rounded-xs border border-line bg-paper px-4 py-3 font-mono text-[0.82rem] leading-relaxed break-all text-ink sm:text-[0.9rem]">
                    {manifest.sha256}
                  </code>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <CopyButton
                      copiedLabel={tVerify("copiedLabel")}
                      label={tVerify("copyLabel")}
                      value={manifest.sha256}
                    />
                    {manifestUrl && (
                      <a
                        className="link-quiet inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-ink"
                        href={manifestUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {tVerify("manifest")}
                        <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                    {signatureUrl && (
                      <a
                        className="link-quiet inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-ink"
                        href={signatureUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {tVerify("signature")}
                        <Icon name="arrowUpRight" size={14} />
                      </a>
                    )}
                  </div>
                </>
              ) : (
                <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft">
                  {tVerify("hashUnavailable")}
                </p>
              )}
            </div>

            <div className="min-w-0 lg:col-span-5">
              <p className="font-mono text-[0.68rem] tracking-[0.07em] text-muted uppercase">
                {tVerify("commandLabel")}
              </p>
              <div className="on-dark mt-3 rounded-xs bg-night p-4 sm:p-5">
                <div className="flex items-start justify-between gap-4">
                  <code className="min-w-0 font-mono text-[0.82rem] leading-relaxed break-words whitespace-normal text-paper/90 sm:whitespace-nowrap">
                    <span className="text-rust-bright">Get-FileHash</span> .\WinRust.exe -Algorithm
                    SHA256
                  </code>
                  <CopyButton
                    copiedLabel={tVerify("copiedLabel")}
                    iconOnly
                    tone="dark"
                    value="Get-FileHash .\WinRust.exe -Algorithm SHA256"
                  />
                </div>
              </div>
              <p className="mt-3.5 text-[0.9rem] leading-relaxed text-ink-soft">
                {tVerify("compareLabel")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Install, update, try ---------- */}
      <section className="section-tight border-b border-line" id="install">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {tInstall("title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {tInstall("lede")}
            </p>
          </div>

          <div className="mt-9 border-t border-ink">
            {installPaths.map((path, index) => (
              <div
                className="grid gap-3 border-b border-line py-7 lg:grid-cols-12 lg:gap-10"
                id={index === 0 ? "try" : undefined}
                key={path.name}
              >
                <h3 className="display-medium text-[1.55rem] text-ink lg:col-span-4">
                  {path.name}
                </h3>
                <p className="max-w-[68ch] text-[1rem] leading-relaxed text-ink-soft lg:col-span-8">
                  {path.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Warnings + requirements ---------- */}
      <section className="section-tight border-b border-line bg-paper">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {tWarnings("title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {tWarnings("lede")}
            </p>
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {warnings.map((item, index) => (
              <div className="border-t border-ink pt-5" key={item.title}>
                <div className="flex items-start gap-3.5">
                  <Icon
                    className="mt-0.5 shrink-0 text-rust"
                    name={warningIcons[index] ?? "shieldAlert"}
                    size={20}
                  />
                  <div>
                    <h3 className="display-medium text-[1.3rem] text-ink">{item.title}</h3>
                    <p className="mt-2 max-w-[56ch] text-[0.96rem] leading-relaxed text-ink-soft">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
            <h2 className="display-medium text-[1.7rem] text-ink lg:col-span-4">
              {tRequirements("title")}
            </h2>
            <div className="lg:col-span-8">
              <ul className="grid gap-3 sm:grid-cols-2">
                {requirements.map((requirement) => (
                  <li
                    className="flex items-start gap-3 text-[0.96rem] leading-relaxed text-ink-soft"
                    key={requirement}
                  >
                    <Icon
                      className="mt-0.5 shrink-0 text-rust"
                      name="check"
                      size={17}
                      strokeWidth={2}
                    />
                    {requirement}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.84rem] text-muted">{tRequirements("source")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Older releases ---------- */}
      <section className="section-tight border-b border-line">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-6">
              {tOlder("title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {tOlder("lede")}
            </p>
          </div>

          {olderReleases.length > 0 ? (
            <>
              <div
                aria-label={tOlder("title")}
                className="scroll-x mt-9"
                role="region"
                tabIndex={0}
              >
                <table className="ruled-table min-w-[46rem]">
                  <thead>
                    <tr>
                      <th scope="col">{tOlder("release")}</th>
                      <th scope="col">{tOlder("published")}</th>
                      <th scope="col">{tOlder("installer")}</th>
                      <th scope="col">{tOlder("size")}</th>
                      <th scope="col">{tOlder("downloads")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {olderReleases.map((release) => (
                      <tr key={release.tag}>
                        <td>
                          <Link
                            className="link-quiet font-mono text-[0.88rem] font-medium text-ink"
                            href={`/changelog/${release.tag}`}
                          >
                            {release.tag}
                          </Link>
                        </td>
                        <td className="font-mono text-[0.84rem] whitespace-nowrap text-ink-soft tabular">
                          {formatDate(release.publishedAt)}
                        </td>
                        <td>
                          {release.installer ? (
                            <a
                              className="link-quiet inline-flex items-center gap-1.5 whitespace-nowrap text-[0.9rem] font-medium text-ink"
                              href={release.installer.url}
                              rel="noreferrer"
                              target="_blank"
                            >
                              <Icon name="download" size={15} />
                              {tOlder("download")}
                            </a>
                          ) : (
                            <span className="text-muted">—</span>
                          )}
                        </td>
                        <td className="font-mono text-[0.84rem] whitespace-nowrap text-ink-soft tabular">
                          {release.installer ? formatBytes(release.installer.size) : "—"}
                        </td>
                        <td className="font-mono text-[0.84rem] whitespace-nowrap text-ink-soft tabular">
                          {formatNumber(release.installerDownloads)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6">
                <a
                  className="inline-flex items-center gap-2 text-[0.92rem] font-semibold text-ink transition-colors hover:text-rust"
                  href={site.github.releasesUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  {tLatest("allReleases")}
                  <Icon name="arrowUpRight" size={16} />
                </a>
              </div>
            </>
          ) : (
            <div className="mt-9 border-t border-ink pt-6">
              <p className="text-[0.98rem] text-ink-soft">{tOlder("empty")}</p>
              <a
                className="link-quiet mt-3 inline-flex items-center gap-2 font-semibold text-ink"
                href={site.github.releasesUrl}
                rel="noreferrer"
                target="_blank"
              >
                {tLatest("allReleases")}
                <Icon name="arrowUpRight" size={16} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section-tight bg-paper">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="display text-[clamp(2.2rem,4.2vw,3.4rem)] text-ink lg:col-span-5">
            {tFaq("title")}
          </h2>
          <div className="border-t border-ink lg:col-span-7">
            {faqItems.map((item) => (
              <details className="group border-b border-line" key={item.question}>
                <summary className="flex items-center justify-between gap-6 py-5 text-left">
                  <span className="font-display text-[1.25rem] leading-snug font-bold tracking-[-0.02em] text-ink [font-stretch:104%]">
                    {item.question}
                  </span>
                  <Icon
                    className="details-chevron shrink-0 text-rust"
                    name="chevronDown"
                    size={19}
                  />
                </summary>
                <p className="max-w-[64ch] pb-6 text-[0.98rem] leading-relaxed text-ink-soft">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
