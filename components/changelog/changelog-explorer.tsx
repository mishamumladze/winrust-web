"use client";

import { useDeferredValue, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";
import { formatNumber } from "@/lib/format";

export type ChangelogEntry = {
  tag: string;
  summary: string;
  published: string;
  searchText: string;
  installerDownloads: number;
  isLatest: boolean;
};

export function ChangelogExplorer({ entries }: { entries: ChangelogEntry[] }) {
  const t = useTranslations("components.changelogExplorer");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const normalized = deferredQuery.trim().toLowerCase();

  const visible = normalized
    ? entries.filter((entry) => entry.searchText.includes(normalized))
    : entries;

  if (entries.length === 0) {
    return (
      <p className="mt-8 border-t border-ink pt-6 text-[0.98rem] text-ink-soft">{t("empty")}</p>
    );
  }

  return (
    <div className="mt-8">
      <div className="max-w-2xl">
        <label className="sr-only" htmlFor="changelog-search">
          {t("searchLabel")}
        </label>
        <div className="relative">
          <Icon
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted"
            name="search"
            size={18}
          />
          <input
            autoComplete="off"
            className="h-12 w-full rounded-xs border border-line-strong bg-paper pr-12 pl-11 text-[0.95rem] text-ink transition-colors placeholder:text-muted focus:border-ink focus:outline-none"
            id="changelog-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("placeholder")}
            spellCheck={false}
            type="search"
            value={query}
          />
          {query && (
            <button
              aria-label={t("clear")}
              className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-xs text-muted transition-colors hover:bg-bone hover:text-ink"
              onClick={() => setQuery("")}
              type="button"
            >
              <Icon name="x" size={17} />
            </button>
          )}
        </div>
      </div>

      <p
        aria-live="polite"
        className="mt-4 font-mono text-[0.7rem] tracking-[0.05em] text-muted uppercase"
      >
        {t("results", { count: visible.length })}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-4 border-t border-ink">
          {visible.map((entry) => (
            <li className="border-b border-line" key={entry.tag}>
              <Link
                className="group grid gap-2.5 px-1 py-5 transition-colors duration-200 hover:bg-bone sm:px-4 lg:grid-cols-[11rem_1fr_8rem_7rem] lg:items-center lg:gap-6"
                href={`/changelog/${entry.tag}`}
              >
                <span className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-[1.4rem] leading-none font-bold tracking-[-0.03em] text-ink transition-colors group-hover:text-rust [font-stretch:106%]">
                    {entry.tag}
                  </span>
                  {entry.isLatest && (
                    <span className="bg-rust px-2 py-1 font-mono text-[0.58rem] leading-none tracking-[0.08em] text-paper uppercase">
                      {t("latest")}
                    </span>
                  )}
                </span>

                <span className="min-w-0">
                  <span className="line-clamp-2 block max-w-[68ch] text-[0.95rem] leading-relaxed text-ink-soft transition-colors group-hover:text-ink">
                    {entry.summary}
                  </span>
                  <span className="mt-1 block font-mono text-[0.68rem] text-muted lg:hidden">
                    {entry.published}
                  </span>
                </span>

                <span className="hidden font-mono text-[0.74rem] whitespace-nowrap text-muted tabular lg:block">
                  {entry.published}
                </span>

                <span className="flex items-center gap-3 lg:justify-end">
                  <span className="font-mono text-[0.76rem] text-muted tabular">
                    <span className="sr-only">{t("download")}: </span>
                    {formatNumber(entry.installerDownloads)}
                  </span>
                  <Icon
                    className="text-line-strong transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-rust"
                    name="arrowRight"
                    size={17}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 border-t border-line pt-6 text-[0.98rem] leading-relaxed text-ink-soft">
          {t("noResults", { query: deferredQuery.trim() })}
        </p>
      )}
    </div>
  );
}
