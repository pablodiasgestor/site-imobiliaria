import { cn } from "@/lib/utils/cn";

interface LoadingStateProps {
  className?: string;
  lines?: number;
}

export function LoadingState({ className, lines = 3 }: LoadingStateProps) {
  return (
    <div className={cn("rounded-[28px] border border-stone/40 bg-warm p-6", className)}>
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-40 rounded-full bg-stone/30" />
        {Array.from({ length: lines }).map((_, index) => (
          <div key={index} className="h-4 rounded-full bg-stone/20" />
        ))}
      </div>
    </div>
  );
}