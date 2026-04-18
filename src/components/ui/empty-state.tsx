import { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-dashed border-stone/60 bg-warm p-8 text-center",
        className,
      )}
    >
      <h3 className="text-3xl text-charcoal">{title}</h3>
      {description ? <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-graphite">{description}</p> : null}
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}