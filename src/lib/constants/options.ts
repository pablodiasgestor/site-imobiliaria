import type { SelectOption } from "@/types/common";
import type {
  PropertyLabel,
  PropertyPurpose,
  PropertySortBy,
  PropertyType,
  FurnishedStatus,
} from "@/types/property";
import type { LeadStatus } from "@/types/lead";
import type { Role } from "@/types/common";

export const PROPERTY_PURPOSE_OPTIONS: SelectOption<PropertyPurpose>[] = [
  { label: "Venda", value: "sale" },
  { label: "Aluguel", value: "rent" },
];

export const PROPERTY_TYPE_OPTIONS: SelectOption<PropertyType>[] = [
  { label: "Casa", value: "house" },
  { label: "Apartamento", value: "apartment" },
  { label: "Terreno", value: "land" },
  { label: "Sala comercial", value: "commercial_room" },
  { label: "Sobrado", value: "townhouse" },
  { label: "Cobertura", value: "penthouse" },
];

export const PROPERTY_LABEL_OPTIONS: SelectOption<PropertyLabel>[] = [
  { label: "Destaque", value: "featured" },
  { label: "Novo", value: "new" },
  { label: "Oportunidade", value: "opportunity" },
  { label: "Lançamento", value: "launch" },
  { label: "Luxo", value: "luxury" },
];

export const PROPERTY_SORT_OPTIONS: SelectOption<PropertySortBy>[] = [
  { label: "Maior relevância", value: "relevance" },
  { label: "Mais recentes", value: "newest" },
  { label: "Menor preço", value: "price_asc" },
  { label: "Maior preço", value: "price_desc" },
  { label: "Destaques", value: "featured" },
];

export const FURNISHED_STATUS_OPTIONS: SelectOption<FurnishedStatus>[] = [
  { label: "Mobiliado", value: "furnished" },
  { label: "Semi mobiliado", value: "semi_furnished" },
  { label: "Não mobiliado", value: "unfurnished" },
];

export const LEAD_STATUS_OPTIONS: SelectOption<LeadStatus>[] = [
  { label: "Novo", value: "new" },
  { label: "Em atendimento", value: "in_service" },
  { label: "Fechado", value: "closed" },
  { label: "Perdido", value: "lost" },
];

export const ROLE_OPTIONS: SelectOption<Role>[] = [
  { label: "Super admin", value: "super_admin" },
  { label: "Admin", value: "admin" },
];
