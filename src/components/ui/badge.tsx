import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant = "default" | "featured" | "success" | "warning" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "border-stone/60 bg-ivory text-charcoal",
  featured: "border-bronze/30 bg-bronze/10 text-bronze",
  success: "border-oliveLuxe/30 bg-oliveLuxe/10 text-oliveLuxe",
  warning: "border-amber-300 bg-amber-50 text-amber-700",
  neutral: "border-stone/60 bg-stone/10 text-graphite",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-[0.02em]",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}