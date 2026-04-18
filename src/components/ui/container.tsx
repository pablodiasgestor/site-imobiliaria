import { cn } from "@/lib/utils/cn";
import { ComponentPropsWithoutRef } from "react";

export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
    return (
        <div
            className={cn(
                "mx-auto w-full max-w-site px-4 sm:px-6 lg:px-8 xl:px-10",
                className,
            )}
            {...props}
        />
    );
}