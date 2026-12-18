import { getTranslations } from "@/i18n/server";
import { getBenchmark, highlightBenchmarkIds } from "@/content/benchmarks";
import { Icon } from "@/components/ui/icon";

/** Four benchmark rows as ruled data, with relative bars drawn from the README figures. */
export function BenchmarkHighlights() {
  const t = getTranslations("components.benchmarkBars");
  const tPerformance = getTranslations("pages.performance");
  const rows = highlightBenchmarkIds
    .map((id) => getBenchmark(id))
    .filter((row): row is NonNullable<typeof row> => Boolean(row && row.raw));

  return (
    <div className="mt-12">
      <div className="grid gap-x-12 border-t border-night-line lg:grid-cols-2">
        {rows.map((row) => {
          const raw = row.raw!;
          const winrustWidth = Math.max((raw.winrust / raw.windows) * 100, 1.5);
          return (
            <article className="border-b border-night-line py-8 lg:py-10" key={row.id}>
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="font-mono text-[0.66rem] tracking-[0.08em] text-paper/60 uppercase">
                    {t("winrust")}
                  </p>
                  <p className="display-condensed mt-2 text-[clamp(2.9rem,5vw,4rem)] leading-[0.9] text-paper">
                    {row.winrust}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[0.66rem] tracking-[0.08em] text-paper/60 uppercase">
                    {t("improvement")}
                  </p>
                  <p className="display-condensed mt-2 text-[clamp(2rem,3.4vw,2.7rem)] leading-[0.95] text-rust-bright">
                    {row.difference}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-[44ch] text-[0.97rem] leading-relaxed text-paper/80">
                {tPerformance(`rows.${row.id}.what`)}
              </p>

              <div className="mt-6 space-y-2.5">
                <div className="grid grid-cols-[4.2rem_1fr] items-center gap-3">
                  <span className="font-mono text-[0.64rem] tracking-[0.06em] text-paper/65 uppercase">
                    {t("winrust")}
                  </span>
                  <div className="h-1.5 bg-paper/10">
                    <div className="h-full bg-rust-bright" style={{ width: `${winrustWidth}%` }} />
                  </div>
                </div>
                <div className="grid grid-cols-[4.2rem_1fr] items-center gap-3">
                  <span className="font-mono text-[0.64rem] tracking-[0.06em] text-paper/60 uppercase">
                    {t("windows")}
                  </span>
                  <div className="h-1.5 bg-paper/10">
                    <div className="h-full w-full bg-paper/30" />
                  </div>
                </div>
              </div>

              <p className="mt-3 font-mono text-[0.68rem] tracking-[0.03em] text-paper/60">
                Windows: {row.windows}
              </p>
            </article>
          );
        })}
      </div>

      <p className="mt-6 inline-flex items-start gap-2 font-mono text-[0.68rem] leading-relaxed tracking-[0.04em] text-paper/60">
        <Icon className="mt-0.5 shrink-0" name="info" size={13} />
        {t("sourceNote")}
      </p>
    </div>
  );
}
