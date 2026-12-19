"use client";

import { useState } from "react";
import { Dialog } from "radix-ui";
import { useTranslations } from "next-intl";
import { BrandIcon } from "@/components/ui/brand-icon";
import { DownloadButton } from "@/components/ui/download-button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { NavLinks } from "@/components/ui/nav-links";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { site } from "@/lib/site";

export function MobileNav() {
  const t = useTranslations("components.navbar");
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Trigger asChild>
        <button
          aria-label={t("menuOpen")}
          className="inline-flex size-11 items-center justify-center rounded-xs border border-line-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper lg:hidden"
          type="button"
        >
          <Icon name="menu" size={20} />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="nav-overlay fixed inset-0 z-50 bg-night/70" />
        <Dialog.Content className="nav-sheet on-dark fixed inset-y-0 right-0 z-50 flex w-[min(100%,26rem)] flex-col overflow-y-auto bg-night p-6 text-paper shadow-[-18px_0_50px_rgba(0,0,0,0.28)] outline-none sm:p-8">
          <Dialog.Title className="sr-only">{t("menuTitle")}</Dialog.Title>
          <Dialog.Description className="sr-only">{t("menuTitle")}</Dialog.Description>

          <div className="flex items-center justify-between gap-4">
            <Logo href="/" label={t("homeLabel")} tone="paper" />
            <div className="flex items-center gap-2">
              <ThemeToggle onDark />
              <Dialog.Close asChild>
                <button
                  aria-label={t("menuClose")}
                  className="inline-flex size-11 items-center justify-center rounded-xs border border-paper/25 text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                  type="button"
                >
                  <Icon name="x" size={20} />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <nav aria-label={t("navLabel")} className="mt-10">
            <NavLinks onNavigate={close} variant="sheet" />
          </nav>

          <div className="mt-8">
            <DownloadButton className="w-full" label={t("download")} size="lg" />
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-10 text-sm font-medium text-paper/75">
            <a
              className="inline-flex items-center gap-2 transition-colors hover:text-paper"
              href={site.github.url}
              onClick={close}
              rel="noreferrer"
              target="_blank"
            >
              <BrandIcon name="github" size={16} />
              {t("github")}
            </a>
            <a
              className="inline-flex items-center gap-2 transition-colors hover:text-paper"
              href={site.discordUrl}
              onClick={close}
              rel="noreferrer"
              target="_blank"
            >
              <BrandIcon name="discord" size={16} />
              {t("discord")}
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
