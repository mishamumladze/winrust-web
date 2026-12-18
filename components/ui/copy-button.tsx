"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type CopyButtonProps = {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  tone?: "light" | "dark";
  iconOnly?: boolean;
};

export function CopyButton({
  value,
  label,
  copiedLabel,
  className,
  tone = "light",
  iconOnly = false,
}: CopyButtonProps) {
  const t = useTranslations("components.copyButton");
  const [copied, setCopied] = useState(false);
  const visibleLabel = label ?? t("copy");
  const successLabel = copiedLabel ?? t("copied");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
      toast.success(successLabel);
    } catch {
      toast.error(t("failed"));
    }
  }

  return (
    <button
      aria-label={iconOnly ? `${visibleLabel}: ${t("label")}` : undefined}
      className={cn(
        "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xs border px-3.5 text-[0.8125rem] font-semibold transition-colors duration-200",
        tone === "dark"
          ? "border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink"
          : "border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper",
        iconOnly && "w-10 px-0",
        className,
      )}
      onClick={copy}
      type="button"
    >
      <Icon name={copied ? "check" : "copy"} size={15} />
      {iconOnly ? (
        <span className="sr-only">{copied ? successLabel : visibleLabel}</span>
      ) : (
        <span aria-live="polite">{copied ? successLabel : visibleLabel}</span>
      )}
    </button>
  );
}
