import { cn } from "@/lib/utils/cn";
import { ComponentPropsWithoutRef } from "react";

export function Section({ className, ...props }: ComponentPropsWithoutRef<"section">) {
    return <section className={cn("py-16 md:py-24", className)} {...props} />;
}