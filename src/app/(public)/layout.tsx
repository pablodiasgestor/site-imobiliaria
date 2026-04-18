import { ReactNode } from "react";
import { SiteHeader } from "@/components/public/header/site-header";
import { SiteFooter } from "@/components/public/footer/site-footer";

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-warm text-charcoal">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
        </div>
    );
}