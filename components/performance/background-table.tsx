import { getTranslations } from "@/i18n/server";
import { backgroundRows } from "@/content/benchmarks";

function Change({ before, after }: { before: string; after: string }) {
  return (
    <span className="whitespace-nowrap font-mono text-[0.84rem] tabular">
      <span className="text-muted line-through decoration-line-strong">{before}</span>
      <span aria-hidden="true" className="mx-2 text-line-strong no-underline">
        →
      </span>
      <span className="font-medium text-ink">{after}</span>
    </span>
  );
}

export function BackgroundTable() {
  const t = getTranslations("pages.performance.background");
  const tTable = getTranslations("components.backgroundTable");
  const changeLabel = `(${t("before")} → ${t("after")})`;

  return (
    <div aria-label={tTable("caption")} className="scroll-x" role="region" tabIndex={0}>
      <table className="ruled-table min-w-[52rem]">
        <caption className="sr-only">{tTable("caption")}</caption>
        <thead>
          <tr>
            <th scope="col">{t("program")}</th>
            <th scope="col">
              {t("cpu")} {changeLabel}
            </th>
            <th scope="col">
              {t("memory")} {changeLabel}
            </th>
            <th scope="col">
              {t("handles")} {changeLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {backgroundRows.map((row) => (
            <tr key={row.id}>
              <td className="pr-8 font-medium whitespace-nowrap text-ink">{t(`rows.${row.id}`)}</td>
              <td className="pr-8">
                <Change after={row.cpuAfter} before={row.cpuBefore} />
              </td>
              <td className="pr-8">
                <Change after={row.memoryAfter} before={row.memoryBefore} />
              </td>
              <td>
                <Change after={row.handlesAfter} before={row.handlesBefore} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
