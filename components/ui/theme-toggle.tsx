"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";
import {
  applyTheme,
  getDocumentTheme,
  getStoredTheme,
  getSystemTheme,
  THEME_EVENT,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
  onDark?: boolean;
};

export function ThemeToggle({ className, onDark = false }: ThemeToggleProps) {
  const t = useTranslations("components.navbar");
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const sync = () => setTheme(getDocumentTheme());
    setMounted(true);
    sync();

    const onTheme = (event: Event) => {
      const detail = (event as CustomEvent<Theme>).detail;
      setTheme(detail === "dark" || detail === "light" ? detail : getDocumentTheme());
    };
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemTheme = () => {
      if (!getStoredTheme()) applyTheme(getSystemTheme(), false);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) applyTheme(getStoredTheme() ?? getSystemTheme(), false);
    };

    window.addEventListener(THEME_EVENT, onTheme);
    window.addEventListener("storage", onStorage);
    media.addEventListener("change", onSystemTheme);
    return () => {
      window.removeEventListener(THEME_EVENT, onTheme);
      window.removeEventListener("storage", onStorage);
      media.removeEventListener("change", onSystemTheme);
    };
  }, []);

  const toggle = () => {
    const next: Theme = getDocumentTheme() === "dark" ? "light" : "dark";
    applyTheme(next, true);
    setTheme(next);
  };

  const label = mounted
    ? t(theme === "dark" ? "themeToLight" : "themeToDark")
    : t("themeToggle");

  return (
    <button
      aria-label={label}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-xs border transition-colors",
        onDark
          ? "border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink"
          : "border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
        className,
      )}
      onClick={toggle}
      title={label}
      type="button"
    >
      <span className="theme-icon theme-icon-light">
        <Icon name="moon" size={19} />
      </span>
      <span className="theme-icon theme-icon-dark">
        <Icon name="sun" size={19} />
      </span>
    </button>
  );
}
