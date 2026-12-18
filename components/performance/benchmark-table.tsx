import { getTranslations } from "@/i18n/server";
import { benchmarkRows } from "@/content/benchmarks";

export function BenchmarkTable() {
  const t = getTranslations("components.benchmarkTable");
  const tPerformance = getTranslations("pages.performance");

  return (
    <div aria-label={t("caption")} className="scroll-x" role="region" tabIndex={0}>
      <table className="ruled-table min-w-[44rem]">
        <caption className="sr-only">{t("caption")}</caption>
        <thead>
          <tr>
            <th scope="col">{t("what")}</th>
            <th scope="col">{t("windows")}</th>
            <th scope="col">{t("winrust")}</th>
            <th scope="col">{t("difference")}</th>
          </tr>
        </thead>
        <tbody>
          {benchmarkRows.map((row) => (
            <tr key={row.id}>
              <td className="max-w-[34rem] pr-8 text-ink">{tPerformance(`rows.${row.id}.what`)}</td>
              <td className="font-mono text-[0.86rem] whitespace-nowrap text-ink-soft tabular">
                {row.windows}
              </td>
              <td className="font-mono text-[0.86rem] font-medium whitespace-nowrap text-rust tabular">
                {row.winrust}
              </td>
              <td className="font-mono text-[0.86rem] font-medium whitespace-nowrap text-ink tabular">
                {row.difference ?? t(row.specialKey ?? "equal")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
