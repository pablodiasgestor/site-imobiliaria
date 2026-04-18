import Link from "next/link";
import { publicNavigation } from "@/lib/constants/navigation";
import { Container } from "@/components/ui/container";

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-40 border-b border-stone/40 bg-warm/90 backdrop-blur">
            <Container className="flex h-20 items-center justify-between">
                <Link href="/" className="font-serif text-2xl tracking-wide text-charcoal">
                    Imobiliária Premium
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    {publicNavigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm text-graphite transition-colors hover:text-charcoal"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <Link
                    href="/contato"
                    className="rounded-full border border-charcoal px-5 py-2.5 text-sm text-charcoal transition hover:bg-charcoal hover:text-warm"
                >
                    Fale conosco
                </Link>
            </Container>
        </header>
    );
}