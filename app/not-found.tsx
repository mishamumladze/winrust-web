import Link from "next/link";
import { getTranslations } from "@/i18n/server";
import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  const t = getTranslations("pages.notFound");

  return (
    <section className="section-tight">
      <div className="shell grid gap-10 py-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[clamp(5rem,14vw,10rem)] leading-none font-medium tracking-[-0.06em] text-rust">
            404
          </p>
          <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)] text-ink">{t("title")}</h1>
          <p className="measure mt-6 text-[1.06rem] leading-relaxed text-ink-soft">{t("body")}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Link className={buttonVariants({ variant: "primary", size: "md" })} href="/">
            {t("home")}
            <Icon name="arrowRight" size={16} />
          </Link>
          <Link className={buttonVariants({ variant: "secondary", size: "md" })} href="/features">
            {t("features")}
          </Link>
        </div>
      </div>
    </section>
  );
}
