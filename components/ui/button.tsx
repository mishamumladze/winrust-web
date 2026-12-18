import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 rounded-xs font-sans font-semibold leading-none tracking-[-0.01em] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 ease-out select-none active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border border-rust bg-rust text-paper shadow-[0_1px_0_rgba(0,0,0,0.18)] hover:border-rust-dark hover:bg-rust-dark",
        secondary: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
        inverse: "border border-paper bg-paper text-ink hover:border-bone hover:bg-bone",
        outlineLight:
          "border border-paper/40 bg-transparent text-paper hover:border-paper hover:bg-paper hover:text-ink",
        quiet:
          "border border-transparent bg-transparent text-ink underline decoration-line-strong decoration-1 underline-offset-4 hover:text-rust hover:decoration-current",
      },
      size: {
        sm: "h-9 px-3.5 text-[0.8125rem]",
        md: "h-11 px-5 text-[0.9375rem]",
        lg: "h-[3.25rem] px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} type={type} {...props} />
  );
}
