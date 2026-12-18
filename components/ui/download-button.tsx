import { buttonVariants } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";
import { getTranslations } from "@/i18n/server";

type DownloadButtonProps = {
  label?: string;
  href?: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  className?: string;
  icon?: boolean;
  srNote?: boolean;
};

/** Every download points at GitHub Releases; this component never mirrors the executable. */
export function DownloadButton({
  label,
  href = site.github.latestReleaseUrl,
  variant = "primary",
  size = "md",
  className,
  icon = true,
  srNote = true,
}: DownloadButtonProps) {
  const t = getTranslations("components.downloadButton");
  const text = label ?? t("fallback");

  return (
    <a
      className={cn(buttonVariants({ variant, size }), className)}
      href={href}
      rel="noreferrer"
      target="_blank"
      title={t("externalNote")}
    >
      {icon && <Icon name="download" size={17} strokeWidth={2} />}
      <span>{text}</span>
      {srNote && <span className="sr-only"> ({t("externalNote")})</span>}
    </a>
  );
}
