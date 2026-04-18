import Link from "next/link";
import { adminNavigation } from "@/lib/constants/navigation";

export function Sidebar() {
    return (
        <aside className="hidden w-72 shrink-0 border-r border-stone/50 bg-warm p-6 lg:block">
            <div className="mb-10">
                <p className="font-serif text-2xl text-charcoal">Admin</p>
                <p className="text-sm text-graphite">Painel da imobiliária</p>
            </div>

            <nav className="space-y-2">
                {adminNavigation.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl px-4 py-3 text-sm text-graphite transition hover:bg-ivory hover:text-charcoal"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}