import Link from "next/link";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
    return (
        <footer className="border-t border-stone/50 bg-ivory py-10">
            <Container className="flex flex-col gap-6 text-sm text-graphite md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="font-serif text-xl text-charcoal">Imobiliária Premium</p>
                    <p>Curadoria, sofisticação e atendimento consultivo.</p>
                </div>

                <div className="flex gap-6">
                    <Link href="/politica-de-privacidade">Política</Link>
                    <Link href="/termos-de-uso">Termos</Link>
                    <Link href="/contato">Contato</Link>
                </div>
            </Container>
        </footer>
    );
}