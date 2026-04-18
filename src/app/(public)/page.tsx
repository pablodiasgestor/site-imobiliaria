import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PropertyCard } from "@/components/public/property/property-card";
import { MOCK_PROPERTIES } from "@/lib/mocks/properties";

export default function HomePage() {
  const featured = MOCK_PROPERTIES.filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Section className="bg-ivory border-b border-stone/40">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-bronze">Curadoria imobiliária</p>
            <h1 className="text-5xl md:text-7xl text-charcoal">
              Imóveis selecionados para quem busca mais do que metragem.
            </h1>
            <p className="mt-6 text-graphite max-w-xl">
              Estrutura premium e navegação pensada para gerar confiança.
            </p>
          </div>
          <div className="min-h-[420px] rounded-[28px] border border-stone/40 bg-sand/50" />
        </Container>
      </Section>

      <Section>
        <Container className="space-y-8">
          <h2 className="text-3xl text-charcoal">Destaques</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
