import type { Metadata } from "next";
import { getTranslations } from "@/i18n/server";
import { BrandIcon } from "@/components/ui/brand-icon";
import { buttonVariants } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icon";
import { JsonLd } from "@/components/ui/json-ld";
import { formatDate, formatNumber } from "@/lib/format";
import { getGitHubSnapshot } from "@/lib/github";
import { createMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { breadcrumbGraph } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export const revalidate = 1800;

export const metadata: Metadata = createMetadata({
  title: "Contributors",
  description:
    "Meet the people who build WinRust: maintainers, code contributors, translators, testers and mod authors, with live GitHub project stats.",
  path: "/contributors",
  image: "/og/contributors.png",
});

type ContributeItem = { title: string; body: string; link: string };
const contributeIcons: IconName[] = ["triangleAlert", "gitFork", "blocks", "fileText"];

export default async function ContributorsPage() {
  const t = getTranslations("pages.contributors");
  const tBoard = getTranslations("components.githubBoard");

  const snapshot = await getGitHubSnapshot();
  const { repo, latestRelease, commits } = snapshot;
  const contributors = snapshot.contributors;
  const maintainers = contributors.filter((person) => person.isMaintainer);
  const others = contributors.filter((person) => !person.isMaintainer);
  const creditedCount = snapshot.creditedContributorCount || contributors.length;
  const contributeItems = t.raw("contribute.items") as ContributeItem[];

  const contributeLinks = [
    site.github.newIssueUrl,
    site.github.contributingUrl,
    site.github.modsGuideUrl,
    site.github.url,
  ];

  const stats = [
    {
      label: t("stats.contributors"),
      value: formatNumber(creditedCount),
      note: t("stats.contributorsNote"),
    },
    { label: t("stats.stars"), value: repo ? formatNumber(repo.stars) : "—" },
    { label: t("stats.forks"), value: repo ? formatNumber(repo.forks) : "—" },
    { label: t("stats.releases"), value: formatNumber(snapshot.releases.length) },
    { label: t("stats.latest"), value: latestRelease?.tag ?? "—" },
  ];

  const jsonLd = breadcrumbGraph([{ name: "Contributors", path: "/contributors" }]);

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

          <dl className="mt-10 grid grid-cols-2 border-t border-ink sm:grid-cols-3 lg:grid-cols-5">
            {stats.map((stat) => (
              <div
                className="flex flex-col-reverse border-b border-line py-5 pr-4 lg:border-r lg:border-b-0 lg:border-line lg:px-5 lg:first:pl-0 lg:last:border-r-0"
                key={stat.label}
              >
                <dt className="mt-1.5 text-[0.84rem] leading-snug text-ink-soft">{stat.label}</dt>
                <dd className="display-condensed text-[clamp(2rem,3.4vw,2.8rem)] text-ink tabular">
                  <span className="block">{stat.value}</span>
                  {"note" in stat && stat.note && (
                    <span className="mt-1 block font-sans text-[0.76rem] font-normal tracking-normal text-muted">
                      {stat.note}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {maintainers.length > 0 && (
        <section className="section-tight border-b border-line">
          <div className="shell">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h2 className="display text-[clamp(2.2rem,4.2vw,3.2rem)] text-ink lg:col-span-6">
                {t("maintainers.title")}
              </h2>
              <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
                {t("maintainers.lede")}
              </p>
            </div>

            <ul className="mt-8 grid border-t border-ink md:grid-cols-2">
              {maintainers.map((person, index) => (
                <li
                  className={cn(
                    "flex items-start gap-5 border-b border-line py-7",
                    index === 0 && "md:pr-10",
                    index === 1 && "md:border-l md:border-line md:pl-10",
                  )}
                  key={person.login}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    className="size-16 shrink-0 rounded-full border border-line bg-paper object-cover"
                    height={64}
                    loading="lazy"
                    src={person.avatarUrl}
                    width={64}
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <a
                        className="font-display text-[1.7rem] leading-none font-bold tracking-[-0.03em] text-ink transition-colors hover:text-rust [font-stretch:106%]"
                        href={person.htmlUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        @{person.login}
                      </a>
                      <span className="text-[0.86rem] font-medium text-rust">
                        {t("maintainers.role")}
                      </span>
                    </div>
                    {person.note && (
                      <p className="mt-2 max-w-[52ch] text-[0.93rem] leading-relaxed text-ink-soft">
                        {person.note}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.82rem] text-muted">
                      {person.contributions !== null && (
                        <span className="font-mono tabular">
                          {t("wall.contributions", { count: person.contributions })}
                        </span>
                      )}
                      <a
                        className="link-quiet inline-flex items-center gap-1.5 font-medium text-ink"
                        href={person.htmlUrl}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {t("wall.githubProfile")}
                        <Icon name="arrowUpRight" size={13} />
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-tight border-b border-line bg-paper">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.2rem)] text-ink lg:col-span-6">
              {t("wall.title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {t("wall.lede")}
            </p>
          </div>

          {others.length > 0 ? (
            <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {others.map((person) => (
                <li className="flex items-start gap-3.5 bg-paper p-5" key={person.login}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    className="size-11 shrink-0 rounded-full border border-line bg-bone object-cover"
                    height={44}
                    loading="lazy"
                    src={person.avatarUrl}
                    width={44}
                  />
                  <div className="min-w-0">
                    <a
                      className="font-display text-[1.18rem] leading-tight font-bold tracking-[-0.02em] text-ink transition-colors hover:text-rust [font-stretch:104%]"
                      href={person.htmlUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      @{person.login}
                    </a>
                    <p className="mt-1 font-mono text-[0.68rem] tracking-[0.03em] text-muted">
                      {person.contributions !== null
                        ? t("wall.contributions", { count: person.contributions })
                        : t("wall.credited")}
                    </p>
                    <p
                      className="mt-2 line-clamp-3 text-[0.86rem] leading-relaxed text-ink-soft"
                      title={person.note ?? undefined}
                    >
                      {person.note ?? t("wall.community")}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 border-t border-line pt-6 text-[0.96rem] text-ink-soft">
              {tBoard("unavailable")}
            </p>
          )}

          <p className="mt-6 max-w-[80ch] text-[0.86rem] leading-relaxed text-muted">
            {t("wall.note")}
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[clamp(2.1rem,3.8vw,2.9rem)] text-ink">
              {t("commits.title")}
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.98rem] leading-relaxed text-ink-soft">
              {t("commits.lede")}
            </p>
          </div>

          <div className="lg:col-span-8">
            {commits.length > 0 ? (
              <ul className="border-t border-ink">
                {commits.slice(0, 6).map((commit) => (
                  <li className="border-b border-line" key={commit.sha}>
                    <a
                      className="group flex items-start justify-between gap-5 py-4"
                      href={commit.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <div className="min-w-0">
                        <p className="text-[0.98rem] leading-snug font-medium text-ink transition-colors group-hover:text-rust">
                          {commit.message}
                        </p>
                        <p className="mt-1.5 font-mono text-[0.68rem] tracking-[0.03em] text-muted">
                          {commit.authorLogin ?? commit.authorName}
                          {commit.date ? ` · ${formatDate(commit.date)}` : ""} · {commit.shortSha}
                        </p>
                      </div>
                      <Icon
                        className="mt-1 shrink-0 text-line-strong transition-colors group-hover:text-rust"
                        name="arrowUpRight"
                        size={16}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border-t border-ink pt-5 text-[0.96rem] text-ink-soft">
                {t("commits.empty")}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section-tight border-y border-line bg-paper">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2 className="display text-[clamp(2.2rem,4.2vw,3.2rem)] text-ink lg:col-span-6">
              {t("contribute.title")}
            </h2>
            <p className="text-[1rem] leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
              {t("contribute.lede")}
            </p>
          </div>

          <div className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {contributeItems.map((item, index) => (
              <div className="border-t border-ink pt-5" key={item.title}>
                <Icon className="text-rust" name={contributeIcons[index] ?? "code"} size={22} />
                <h3 className="display-medium mt-3 text-[1.4rem] text-ink">{item.title}</h3>
                <p className="mt-2 max-w-[58ch] text-[0.96rem] leading-relaxed text-ink-soft">
                  {item.body}
                </p>
                <a
                  className="link-quiet mt-4 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-ink"
                  href={contributeLinks[index]}
                  rel="noreferrer"
                  target="_blank"
                >
                  {item.link}
                  <Icon name="arrowUpRight" size={15} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark section-tight bg-night text-paper">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="display text-[clamp(2.4rem,4.6vw,3.9rem)] text-paper lg:col-span-7">
            {t("community.title")}
          </h2>
          <div className="lg:col-span-5">
            <p className="text-[1.02rem] leading-relaxed text-paper/80">{t("community.body")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                className={buttonVariants({ variant: "inverse", size: "md" })}
                href={site.discordUrl}
                rel="noreferrer"
                target="_blank"
              >
                <BrandIcon name="discord" size={17} />
                {t("community.discordCta")}
              </a>
              <a
                className={buttonVariants({ variant: "outlineLight", size: "md" })}
                href={site.github.url}
                rel="noreferrer"
                target="_blank"
              >
                <BrandIcon name="github" size={17} />
                {t("community.githubCta")}
              </a>
            </div>
            <p className="mt-6 max-w-[52ch] text-[0.82rem] leading-relaxed text-paper/60">
              {t("community.sourceNote")}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
