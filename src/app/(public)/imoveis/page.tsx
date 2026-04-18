import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PropertyCard } from "@/components/public/property/property-card";
import { PropertyFilters } from "@/components/public/filters/property-filters";
import { MOCK_PROPERTIES } from "@/lib/mocks/properties";

export default function PropertiesPage() {
  return (
    <>
      <Section className="bg-ivory border-b border-stone/40">
        <Container>
          <h1 className="text-4xl md:text-6xl text-charcoal">Imóveis</h1>
          <p className="mt-3 text-graphite max-w-xl">Explore propriedades selecionadas com curadoria.</p>
        </Container>
      </Section>

      <Section>
        <Container className="space-y-8">
          <PropertyFilters />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MOCK_PROPERTIES.map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}