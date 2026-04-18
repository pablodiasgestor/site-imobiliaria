import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils/format";

export function PropertyCard({ p }: { p: any }) {
  return (
    <Link href={`/imoveis/${p.slug}`} className="group block">
      <div className="overflow-hidden rounded-[28px] border border-stone/40 bg-warm">
        <div className="relative aspect-[4/3]">
          <Image src={p.cover} alt={p.title} fill className="object-cover transition duration-300 group-hover:scale-[1.02]" />
          <div className="absolute left-4 top-4 flex gap-2">
            <Badge variant="neutral">{p.purpose}</Badge>
            {p.featured && <Badge variant="featured">Destaque</Badge>}
          </div>
        </div>
        <div className="p-5">
          <p className="text-xs uppercase tracking-[0.14em] text-graphite">
            {p.neighborhood} • {p.city}
          </p>
          <h3 className="mt-2 text-xl leading-tight text-charcoal">{p.title}</h3>
          <p className="mt-3 text-lg font-medium text-charcoal">
            {p.purpose === "aluguel" ? formatCurrency(p.price) + "/mês" : formatCurrency(p.price)}
          </p>
          <p className="mt-2 text-sm text-graphite">
            {p.bedrooms} quartos • {p.bathrooms} banheiros • {p.parking} vagas • {p.area}m²
          </p>
        </div>
      </div>
    </Link>
  );
}
