import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { MOCK_PROPERTIES } from "@/lib/mocks/properties";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

export default function PropertyDetail({ params }: { params: { slug: string } }) {
  const p = MOCK_PROPERTIES.find((x) => x.slug === params.slug);
  if (!p) return notFound();

  return (
    <>
      <Section className="bg-ivory border-b border-stone/40">
        <Container className="space-y-3">
          <h1 className="text-4xl md:text-6xl text-charcoal">{p.title}</h1>
          <p className="text-graphite">{p.neighborhood} • {p.city}</p>
          <p className="text-xl text-charcoal">{p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-stone/40">
              <Image src={p.cover} alt={p.title} fill className="object-cover" />
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl text-charcoal">Descrição</h2>
              <p className="text-graphite">
                Apresentação premium do imóvel com layout limpo e leitura confortável.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-stone/40 bg-warm p-6 space-y-4 h-fit">
            <p className="text-sm text-graphite">Tenho interesse</p>
            <Button className="w-full">Falar no WhatsApp</Button>
            <Button variant="secondary" className="w-full">Enviar mensagem</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}