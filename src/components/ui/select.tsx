import { forwardRef, SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, error = false, children, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(
        "h-12 w-full rounded-xl border bg-ivory px-4 text-sm text-charcoal outline-none transition focus:border-charcoal",
        error ? "border-red-400" : "border-stone/60",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
});