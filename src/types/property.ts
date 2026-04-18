import type { BaseEntity, EntityStatus, SeoFields, UUID } from "./common";
  areaPrivate?: number | null;
  featured: boolean;
  coverImageUrl?: string | null;
  coverAlt?: string | null;
  labels: PropertyLabel[];
}

export interface PropertyDetailData extends Property {}

export interface PropertySearchParams {
  page?: number;
  pageSize?: number;
  purpose?: PropertyPurpose;
  propertyType?: PropertyType;
  city?: string;
  neighborhood?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  parkingSpaces?: number;
  minArea?: number;
  code?: string;
  label?: PropertyLabel;
  q?: string;
  sortBy?: PropertySortBy;
}

export type PropertySortBy =
  | "relevance"
  | "newest"
  | "price_asc"
  | "price_desc"
  | "featured";

export interface PropertyFiltersState {
  purpose?: PropertyPurpose | "";
  propertyType?: PropertyType | "";
  city?: string;
  neighborhood?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  bathrooms?: string;
  parkingSpaces?: string;
  minArea?: string;
  code?: string;
  label?: PropertyLabel | "";
  q?: string;
  sortBy?: PropertySortBy;
}