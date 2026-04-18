import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface AdminShellProps {
    children: ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
    return (
        <div className="min-h-screen bg-ivory text-charcoal">
            <div className="flex min-h-screen">
                <Sidebar />

                <div className="flex min-h-screen flex-1 flex-col">
                    <Topbar />
                    <main className="flex-1 p-6 md:p-8">{children}</main>
                </div>
            </div>
        </div>
    );
}