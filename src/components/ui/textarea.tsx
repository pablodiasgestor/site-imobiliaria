import { forwardRef, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, error = false, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      className={cn(
        "min-h-[140px] w-full rounded-2xl border bg-ivory px-4 py-3 text-sm text-charcoal outline-none transition placeholder:text-graphite/60 focus:border-charcoal",
        error ? "border-red-400" : "border-stone/60",
        className,
      )}
      {...props}
    />
  );
});