import { getTranslations } from "@/i18n/server";
import { DownloadButton } from "@/components/ui/download-button";
import { Logo } from "@/components/ui/logo";
import { MobileNav } from "@/components/ui/mobile-nav";
import { NavLinks } from "@/components/ui/nav-links";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  const t = getTranslations("components.navbar");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bone">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <Logo label={t("homeLabel")} />

        <nav aria-label={t("navLabel")} className="hidden lg:block">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2.5">
          <DownloadButton className="hidden sm:inline-flex" label={t("download")} size="sm" />
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
