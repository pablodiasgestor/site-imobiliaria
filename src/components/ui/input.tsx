import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, error = false, ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      className={cn(
        "h-12 w-full rounded-xl border bg-ivory px-4 text-sm text-charcoal outline-none transition placeholder:text-graphite/60 focus:border-charcoal",
        error ? "border-red-400" : "border-stone/60",
        className,
      )}
      {...props}
    />
  );
});