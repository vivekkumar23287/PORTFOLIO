import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-emerald-500 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "rounded-full text-sm text-white shadow-lg",
        secondary:
          "rounded-full text-sm border border-[var(--border)] bg-[var(--glass-bg)] text-[var(--text-primary)] backdrop-blur-md",
        ghost:
          "rounded-full text-sm border border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
        icon:
          "rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)]",
      },
      size: {
        sm: "px-3.5 py-2 text-xs",
        md: "px-4 py-2.5 text-sm",
        lg: "h-[52px] px-6 text-xs uppercase tracking-widest font-bold",
        icon: "w-10 h-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

export function getButtonClassName(
  props?: ButtonVariantProps,
  className?: string
) {
  return cn(buttonVariants(props), className);
}
